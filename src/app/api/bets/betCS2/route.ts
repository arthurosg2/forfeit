import { NextRequest, NextResponse } from "next/server";

import { PrismaClient } from '@/generated/prisma/client';

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
    try {
        const bets = await prisma.oddEvent.findMany({
            select: {
                id: true,      // ou outro campo identificador
                odds: true,    // odds será usado como title
            },
        });
        const betsSerialized = bets.map(bet => ({
            id: bet.id.toString(),      // se id for BigInt
            title: bet.odds.toString(), // odds vira title
        }));
        return NextResponse.json(betsSerialized, { status: 200 });
    } catch (error) {
        console.error("Error fetching bets:", error);
        return NextResponse.json({ error: "Erro ao buscar apostas." }, { status: 500 });
    }
}