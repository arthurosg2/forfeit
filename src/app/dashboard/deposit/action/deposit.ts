'use server';

import { PrismaClient } from '@/generated/prisma/client';
import crypto from "crypto";

const prisma = new PrismaClient();

export async function depositUserWallet(amount: string , userId: number) {
    //review this here later add isverify session
    try{

        const deposit = {
            amount: amount,
            provider: '...',
            transactionCode: `DEP-${Date.now()}-${crypto.randomBytes(6).toString("hex")}`,
            metadata: { info: 'Depósito inicial' },
            createdAt: new Date(),
            updatedAt: new Date(),
        } 

        const wallet = await prisma.usersWallet.findUnique({
            where: { userId: userId }
        });

        if (!wallet) {
            return {success: false, message: 'Carteira não encontrada', status: 404}
        }
        if (wallet.is_locked) {
            return {success: false, message: 'Carteira bloqueada', status: 423}
        }

        const walletDeposit = await prisma.walletDeposit.create({
            data: {
                amount: deposit.amount,
                provider: deposit.provider,
                transactionCode: deposit.transactionCode,
                metadata: deposit.metadata,
                wallet: {
                    connect: { id: wallet.id }
                }
            }
        });

        //Atomicidade
        await prisma.$transaction(async (tx) => {
            
            const response = await fetch ('http://localhost:3000/api/transactions/deposit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(deposit.amount)
            });

            if (!response.ok) {
                throw new Error('Failed to process deposit');
            }
            
            await tx.walletDeposit.update({
                where: { id: walletDeposit.id },
                data: { 
                    status: 'completed',
                }
            });
            
            await tx.usersWallet.update({
                where: { 
                    id: wallet.id,
                    version: wallet.version,
                    is_locked: false
                },
                data: { 
                    balance: { increment: deposit.amount },
                    version: { increment: 1 }
                }
            });
            
            await tx.walletTransactions.create({
                data: {
                    reason: 'deposit',
                    amount: deposit.amount,
                    balanceBefore: wallet.balance,
                    balanceAfter: wallet.balance.add(deposit.amount),
                    entityId: walletDeposit.id,
                    entityType: 'deposit',
                    metadata: deposit.metadata,
                    wallet: {   
                        connect: { id: wallet.id }
                    }
                }
            });
            
            const userXp = await tx.users.update({
                where: { id: userId },
                data: { experience: { increment: 150 } },
                select: { experience: true, currentLevel: true }
            });

            const level = await tx.level.findFirst({
                where: { xpRequired: { lte: userXp.experience } },
                orderBy: { xpRequired: 'desc' }
            });

            if (level && level.level > userXp.currentLevel) {
                await tx.users.update({
                    where: { id: userId },
                    data: { currentLevel: level.level }
                });
            }

            return;
        }, { 
            timeout: 20000,  
            maxWait: 5000,   
        });
        return {success: true, message: 'Depósito realizado com sucesso', status: 200}
    } catch (error: any) {
        console.error('Error during deposit process:', error);
        return {success: false, message: error.message, status: 500}
        // throw error;
    }
}
