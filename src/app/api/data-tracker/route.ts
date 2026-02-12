import { PrismaClient } from '@/generated/prisma/client';
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  const data = await request.json();
  const authHeader = request.headers.get("authorization");
  let accessToken = null;

  if (data.map.mode !== "competitive") {
    return NextResponse.json({ error: "Only competitive mode is supported." }, { status: 400 });
  }

  if (!authHeader) {
  return NextResponse.json({ error: "Authorization header missing" }, { status: 401 });
}

  if (authHeader && authHeader.startsWith("Bearer ")) {
    accessToken = authHeader.substring(7); // Remove "Bearer "
  }

  const tokenData = await prisma.oAuthExeAccessToken.findUnique({
    where: { token: accessToken ?? undefined },
    include: {
      oAuthExe: true, // inclui o OAuthExe relacionado
    },
  });

  if (!tokenData) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bet = await prisma.betsCS2.findFirst({
    where: {
      steamConn: {
        userId: tokenData.oAuthExe.userId!,
      },
    },
    include: {
      steamConn: true, // para garantir o join
    },
  });

  if (!bet) {
    // Nenhuma aposta encontrada
    console.log("Aposta não encontrada:", bet);
    return NextResponse.json({ message: "No data found" }, { status: 404 });
  } 

  if (bet.status !== "waiting") {
    return NextResponse.json({ error: `Bet already resolved with status: ${bet.status}` }, { status: 409 });
  }

  const wallet = await prisma.usersWallet.findUnique({
    where: { userId: bet.steamConn.userId, is_locked: false },
  });

  if (!wallet) {
    return NextResponse.json({ error: "Wallet not found or locked" }, { status: 404 });
  }

  let matchResult = await prisma.$transaction(async (tx) => {
    const matchHistory = await tx.matchHistory.create({
      data: {
        jsonData: data, // campo Json não precisa de JSON.stringify
        bet: {
          connect: { id: bet.id } // conecta à aposta existente
        }
      },
    });
    const json = matchHistory.jsonData as any;
    const matchResult = await tx.matchResult.create({
      data: {
        matchHistory: {
          connect: { id: matchHistory.id } // conecta ao matchHistory criado
        },
        result: "win", // ou "loss", "draw" conforme o resultado real
        kills: json.match_stats!.kills,
        deaths: json.match_stats!.deaths,
        kdRatio: json.match_stats!.assists,
        scoreTeam: json.match_stats!.mvps,
        scoreEnemy: json.match_stats!.score,
        // processedAt é preenchido automaticamente
      },
    });
    console.log("Match created:", matchResult.id);
    return matchResult;
  })

  let betWon = false;
    const oddEvent = await prisma.oddEvent.findUnique({
    where: { id: bet.oddEventId },
  });

  switch (oddEvent!.type) {
    case "match_win":
      betWon = matchResult.result === "win";
      break;
    case "kills_over":
      // Assumindo que bet.oddEvent tem um valor mínimo esperado
      betWon = matchResult.kills! > 15; // ajuste conforme sua lógica
      break;
    case "kd_over":
      betWon = matchResult.kdRatio! > 1.0; // ajuste conforme sua lógica
      break;
    // adicione outros tipos conforme necessário
  }

  await prisma.$transaction(async (tx) => {
    // Atualizar status da aposta
    await tx.betsCS2.update({
      where: { id: bet.id, version: bet.version },
      data: {
        status: betWon ? "won" : "lost",
        resolvedAt: new Date(),
        payoutStatus: "pending",
      },
    });

    // Se a aposta foi ganha, creditar o payout na carteira do usuário
    if (betWon) {
      await tx.usersWallet.update({
        where: { userId: tokenData.oAuthExe.userId!, version: wallet!.version, is_locked: false },
        data: { balance: { increment: bet.payout } },
      });
      await tx.betsCS2.update({
        where: { id: bet.id, version: bet.version, payoutStatus: "pending", status: "won" },
        data: {
          payoutAt: new Date(),
          resolvedAt: new Date(),
          resolvedReason: "Bet won - payout credited",
          paymentIdempotencyKey: `payout-${bet.id}-${Date.now()}`,
          payoutStatus: "paid",
        },
      });
    } else {
      await tx.betsCS2.update({
        where: { id: bet.id, version: bet.version, payoutStatus: "pending", status: "lost" },
        data: {
          resolvedAt: new Date(),
          resolvedReason: "Bet lost - no payout",
          payoutStatus: "not_paid",
        },
      });
    }
  });


  console.log("Received data:", data);
  console.log("Received token:", accessToken);


  return NextResponse.json({ message: "Data received successfully" }, { status: 200 });
}