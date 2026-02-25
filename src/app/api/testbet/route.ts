import { NextResponse, NextRequest } from "next/server";
import { verifySession } from '@/lib/dataAccessLayer';
import { PrismaClient } from '@/generated/prisma/client';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { betId, amount } = body;
        //-------------------------- Validations --------------------------//
        // Verify user session
        const session = await verifySession();

        if (!session) {
            return NextResponse.json({ error: "Usuário não autenticado." }, { status: 401 });
        }

        // Check if odd event exists
        const betEvent = await prisma.oddEvent.findUnique({ where: { id: betId } });
        if (!betEvent) {
            return NextResponse.json({ error: "Evento de aposta não encontrado." }, { status: 400 });
        }

        // Validate bet amount
        if (!amount || typeof amount !== "number" || amount <= 0) {
            return NextResponse.json({ error: "Valor da aposta inválido." }, { status: 400 });
        }

        // Check user wallet balance
        const wallet = await prisma.usersWallet.findUnique({
            where: { userId: session!.userId },
        });
        if (!wallet) {
            return NextResponse.json({ error: "Carteira do usuário não encontrada." }, { status: 400 });
        }
        if (wallet.balance.toNumber() < amount) {
            return NextResponse.json({ error: "Saldo insuficiente." }, { status: 400 });
        }

        // Check if user has connected Steam account
        const haveAccountSteam = await prisma.steamConnections.findUnique({
            where: { userId: session!.userId },
        });
        
        if (!haveAccountSteam) {
            return NextResponse.json({ error: "Steam account not connected." }, { status: 400 });
        }

        // Prevent duplicate bets on the same event
        const existingBet = await prisma.betsCS2.findFirst({
            where: { steamId: haveAccountSteam.steamId, resolvedAt: null,},
        });
        if (existingBet) {
            return NextResponse.json({ error: "Você já apostou nesse evento." }, { status: 400 });
        }


        //-----------------------------------------------------------------//

        const createBet =await prisma.$transaction(async (tx) => {
            try {
                // Record the bet
                const bet = await tx.betsCS2.create({
                    data: {
                        steamId: haveAccountSteam.steamId,
                        oddEventId: betEvent.id,
                        amount: amount,
                        odds: betEvent.odds,
                        payout: betEvent.odds.toNumber() * amount,
                    },
                });

                // Deduct bet amount from user wallet
                await tx.usersWallet.update({
                    where: { userId: session!.userId },
                    data: { balance: { decrement: amount } },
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

                return true;
            } catch (error) {
                console.error("Transaction error:", error);
                return false;
            }
        });

        if (!createBet) {
            return NextResponse.json({ error: "Failed to place bet." }, { status: 500 });
        }

        return NextResponse.json({ message: "Bet placed successfully." }, { status: 200 });
    } catch (error) {
        console.error("Error processing bet:", error);
        return NextResponse.json({ error: "Failed to place bet." }, { status: 500 });
    }
}