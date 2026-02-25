"use server";
import { PrismaClient } from '@/generated/prisma/client';

const prisma = new PrismaClient();

export default async function (userId: number, challengeId: number, amount: number) {
    try {
        // Check if odd event exists
        const betEvent = await prisma.gamesOdds.findUnique({ where: { id: challengeId } });
        if (!betEvent) {
            return { success: false, message: 'Evento de aposta não encontrado.', status: 400 };
        }

        // Validate bet amount
        if (!amount || typeof amount !== "number" || amount <= 0) {
            return { success: false, message: "Valor da aposta inválido.", status: 400 };
        }

        // Check user wallet balance
        const wallet = await prisma.usersWallet.findUnique({
            where: { userId: userId, is_locked: false },
        });
        if (!wallet) {
            return { success: false, message: "Carteira do usuário não encontrada.", status: 400 };
        }
        if (wallet.balance.toNumber() < amount) {
            return { success: false, message: "Saldo insuficiente.", status: 400 };
        }

        // Check if user has connected Steam account
        const haveAccountSteam = await prisma.steamConnections.findUnique({
            where: { userId: userId },
        });
        
        if (!haveAccountSteam) {
            return { success: false, message: "Steam account not connected.", status: 400 };
        }

        // Prevent duplicate bets on the same event
        const existDeduce = await prisma.decuces.findFirst({
            where: {
                userId: userId,
                resolvedAt: null,
                gamesOdds: {
                    game: betEvent.game 
                }
            }
        });
        if (existDeduce) {
            return { success: false, message: "Você já apostou nesse jogo.", status: 400 };
        }

        //-----------------------------------------------------------------//

        const createBet =await prisma.$transaction(async (tx) => {
            try {
                // Record the bet
                const bet = await tx.decuces.create({
                    data: {
                        userId: userId,
                        gamesOddsId: betEvent.id,
                        amount: amount,
                        odd: betEvent.odd,
                        payout: betEvent.odd.toNumber() * amount,
                    },
                });

                // Deduct bet amount from user wallet
                await tx.usersWallet.update({
                    where: { userId: userId, version: wallet.version, is_locked: false },
                    data: { balance: { decrement: amount }, version: { increment: 1 } },
                });

                // Log the wallet transaction
                await tx.walletTransactions.create({
                    data: {
                        walletId: wallet.id,
                        reason: "bet_placed",
                        amount: -amount,
                        balanceBefore: wallet.balance,
                        balanceAfter: wallet.balance.sub(amount),
                        entityId: bet.id,
                        entityType: "betCS2",
                        description: `Bet placed on event ${betEvent.id}`,
                    },
                });
                
                const userXp = await tx.users.update({
                    where: { id: userId },
                    data: { xp: { increment: betEvent.odd.toNumber() * 250 } },
                    select: { xp: true, level: true }
                });

                const level = await tx.levels.findFirst({
                    where: { xpRequired: { lte: userXp.xp } },
                    orderBy: { xpRequired: 'desc' }
                });

                if (level && level.id > userXp.level) {
                    await tx.users.update({
                        where: { id: userId },
                        data: { level: level.id }
                    });
                }

                return true;
            } catch (error) {
                console.error("Transaction error:", error);
                return false;
            }
        });

        if (!createBet) {
            return { success: false, message: "Failed to place bet.", status: 500 };
        }

        return { success: true, message: "Bet placed successfully.", status: 200 };
    } catch (error) {
        console.error("Error processing bet:", error);

        return { success: false, message: "Failed to place bet.", status: 500 };
    }
}