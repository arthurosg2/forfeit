'use server';

import { PrismaClient } from '@/generated/prisma/client';
import { getUserWalletAllInfo } from '@/lib/dataAccessLayer';
import { decrypt } from '@/lib/session';
import { cookies } from 'next/headers';
import crypto from 'crypto';

const prisma = new PrismaClient();

export async function getWithdrawWalletInfo(): Promise<{ balance: number } | null> {
  const cookieStore = await cookies();
  const sessionIdCookie = cookieStore.get('session_id');
  if (!sessionIdCookie?.value) return null;
  const sessionData = await decrypt(sessionIdCookie.value);
  if (!sessionData) return null;
  const walletInfo = await getUserWalletAllInfo(sessionData.userId);
  return { balance: walletInfo.balance };
}

export async function withdrawalUserWallet(amount: string) {
    // TODO: obter userId da sessão (decrypt cookie session_id)
    try {
        const userId = 1;
        const amountNum = Number(amount);
        if (!amount || isNaN(amountNum) || amountNum <= 0) {
            throw new Error('Valor inválido');
        }

        const withdrawal = {
            amount: amountNum,
            provider: '...',
            transactionCode: `WDR-${Date.now()}-${crypto.randomBytes(6).toString("hex")}`,
            metadata: { info: 'Saque teste' },
        };

        const wallet = await prisma.usersWallet.findUnique({
            where: { userId, is_locked: false },
        });

        if (!wallet) {
            throw new Error('Carteira não encontrada');
        }
        if (wallet.balance.toNumber() < amountNum) {
            throw new Error('Saldo insuficiente');
        }

        const walletWithdrawal = await prisma.walletWithdrawal.create({
            data: {
                amount: -amountNum,
                provider: withdrawal.provider,
                transactionCode: withdrawal.transactionCode,
                metadata: withdrawal.metadata,
                wallet: {
                    connect: { id: wallet.id },
                },
            },
        });

        //Atomicidade
        await prisma.$transaction(async (tx) => {
            
            const response = await fetch(`${process.env.BASE_URL}/api/transactions/withdrawal`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(amountNum),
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
                    is_locked: false,
                },
                data: {
                    balance: { decrement: amountNum },
                    version: { increment: 1 },
                },
            });

            await tx.walletTransactions.create({
                data: {
                    reason: 'withdrawal',
                    amount: -amountNum,
                    balanceBefore: wallet.balance,
                    balanceAfter: wallet.balance.sub(amountNum),
                    entityId: walletWithdrawal.id,
                    entityType: 'withdrawal',
                    metadata: withdrawal.metadata,
                    wallet: {
                        connect: { id: wallet.id },
                    },
                },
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
