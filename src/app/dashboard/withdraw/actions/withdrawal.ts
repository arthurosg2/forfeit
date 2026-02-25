'use server';

import { PrismaClient } from '@/generated/prisma/client';
import crypto from "crypto";

const prisma = new PrismaClient();

export async function withdrawalUserWallet(amount: string) {
    //review this here later add isverify session
    try{
        const userId = 1; 

        const withdrawal = {
            amount: amount,
            provider: '...',
            transactionCode: `WDR-${Date.now()}-${crypto.randomBytes(6).toString("hex")}`,
            metadata: { info: 'Saque teste' },
        } 

        const wallet = await prisma.usersWallet.findUnique({
            where: { id: userId }
        });

        if (!wallet) {
            throw new Error('Carteira não encontrada');
        }
        if (wallet.is_locked) {
            throw new Error('Carteira bloqueada');
        }
        if (wallet.balance.toNumber() < Number(amount)) {
            throw new Error('Saldo insuficiente');
        }

        const walletWithdrawal = await prisma.walletWithdrawal.create({
            data: {
                amount: -withdrawal.amount,
                provider: withdrawal.provider,
                transactionCode: withdrawal.transactionCode,
                metadata: withdrawal.metadata,
                wallet: {
                    connect: { id: wallet.id }
                }
            }
        });

        //Atomicidade
        await prisma.$transaction(async (tx) => {
            
            const response = await fetch (`${process.env.BASE_URL}/api/transactions/withdrawal`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(withdrawal.amount)
            });

            if (!response.ok) {
                throw new Error('Failed to process withdrawal');
            }

            await tx.walletWithdrawal.update({
                where: { id: walletWithdrawal.id },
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
                    balance: { decrement: withdrawal.amount },
                    version: { increment: 1 }
                }
            });
            
            await tx.walletTransactions.create({
                data: {
                    reason: 'withdrawal',
                    amount: -withdrawal.amount,
                    balanceBefore: wallet.balance,
                    balanceAfter: wallet.balance.sub(withdrawal.amount),
                    entityId: walletWithdrawal.id,
                    entityType: 'withdrawal',
                    metadata: withdrawal.metadata,
                    wallet: {
                        connect: { id: wallet.id }
                    }
                }
            });
            
        }, { 
            timeout: 20000,  
            maxWait: 5000,   
        });
            return { transactionCode: withdrawal.transactionCode };
    } catch (error) {
        console.error('Error during withdrawal process:', error);
        throw error;
    }
}
