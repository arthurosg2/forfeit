import { PrismaClient } from '@/generated/prisma/client';
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  const data = await request.json();
  const authHeader = request.headers.get("authorization");
  let accessToken = null;

  if (!authHeader) {
    return NextResponse.json({ error: "Authorization header missing" }, { status: 401 });
  }

  if (authHeader && authHeader.startsWith("Bearer ")) {
    accessToken = authHeader.substring(7); // Remove "Bearer "
  }

  const tokenData = await prisma.oAuthExeAccessToken.findUnique({
    where: { token: accessToken! },
    include: {
      oAuthExe: true, // inclui o OAuthExe relacionado
    },
  });

  if (!tokenData) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = `https://api.steampowered.com/ICSGOPlayers_730/GetNextMatchSharingCode/v1/?key=${process.env.STEAM_WEB_API_KEY}&steamid=76561198126154473&steamidkey=9BBW-R48HJ-5Y2Q&knowncode=CSGO-N8E4v-Z7uxK-3FHWV-EDNFi-SuHaA`;

  const response = await fetch(url);

  if (!response.ok) {
    console.log("Failed to fetch match data from Steam API:", response.statusText);
    return NextResponse.json({ error: "Failed to fetch match data" }, { status: 502 });
  }

  const newShareCode = await response.json();

  if (!newShareCode.result || newShareCode.result.nextcode === "") {
    return NextResponse.json({ message: "Nenhuma nova partida encontrada" }, { status: 204 });
  }

  prisma.steamConnections.findUnique({
    where: { userId: tokenData.oAuthExe.userId! },
  }).then((steamConn) => {
    if (!steamConn) {
      console.log("Steam connection not found for user:", tokenData.oAuthExe.userId);
      return NextResponse.json({ error: "Steam connection not found" }, { status: 404 });
    }
  });

  
  const bet = await prisma.decuces.findFirst({
    where: {
      userId: tokenData.oAuthExe.userId!,
      status: "waiting",
      is_locked: false
    },
  });
  
  if (!bet) {
    // Nenhuma aposta encontrada
    console.log("Aposta não encontrada:", bet);
    return NextResponse.json({ message: "No data found" }, { status: 404 });
  } 
  
  const moreResults = await fetch("http://localhost:3001/fetch-match", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ shareCode: 'CSGO-N8E4v-Z7uxK-3FHWV-EDNFi-SuHaA' }),
  });

  if (!moreResults.ok) {
    console.log("Failed to fetch match details from internal API:", moreResults.statusText);
    return NextResponse.json({ error: "Failed to fetch match details" }, { status: 502 });
  }

  const matchDetails = await moreResults.json();

  const mergedData = { ...data, ...matchDetails };

  console.log("Match details received from internal API:", matchDetails);
  
  const wallet = await prisma.usersWallet.findUnique({
    where: { userId: bet.userId, is_locked: false },
  });

  if (!wallet) {
    return NextResponse.json({ error: "Wallet not found or locked" }, { status: 404 });
  }

  let matchResult = await prisma.$transaction(async (tx) => {
    const matchHistory = await tx.matchHistory.create({
      data: {
        jsonData: mergedData, // campo Json não precisa de JSON.stringify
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
        kills: json.player.match_stats?.kills ?? 0,
        deaths: json.player.match_stats?.deaths ?? 0,
        kdRatio: json.player.match_stats?.assists ?? 0,
        scoreTeam: json.player.match_stats?.mvps ?? 0,
        scoreEnemy: json.player.match_stats?.score ?? 0,
        // processedAt é preenchido automaticamente
      },
    });
    console.log("Match created:", matchResult.id);
    return matchResult;
  })

  let betWon = false;
    const gameOdd = await prisma.gamesOdds.findUnique({
    where: { id: bet.gamesOddsId },
  });

  switch (gameOdd!.type) {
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
    await tx.decuces.update({
      where: { id: bet.id, version: bet.version, status: "waiting", is_locked: false },
      data: {
        status: betWon ? "won" : "lost",
        resolvedAt: new Date(),
        payoutStatus: "paid",
        payoutAt: new Date(),
        resolvedReason: "Bet won - payout credited",
        paymentIdempotencyKey: `payout-${bet.id}-${Date.now()}`,
        version: { increment: 1 },
      },
    });

    // Se a aposta foi ganha, creditar o payout na carteira do usuário
    if (betWon) {
      await tx.walletTransactions.create({
        data: {
          walletId: wallet.id,
          reason: "bet_won",
          amount: bet.payout,
          balanceBefore: wallet.balance,
          balanceAfter: wallet.balance.add(bet.payout),
          entityId: bet.id,
          entityType: "Deduce",
          description: `Bet won on event ${bet.gamesOddsId}`,
        },
      });

      await tx.usersWallet.update({
        where: { userId: tokenData.oAuthExe.userId!, version: wallet.version, is_locked: false },
        data: { balance: { increment: bet.payout }, version: { increment: 1 } },
      });
      const userXp = await tx.users.update({
          where: { id: tokenData.oAuthExe.userId! },
          data: { xp: { increment: bet.odd.toNumber() * 350 } },
          select: { xp: true, level: true }
      });

      const level = await tx.levels.findFirst({
          where: { xpRequired: { lte: userXp.xp } },
          orderBy: { xpRequired: 'desc' }
      });

      if (level && level.id > userXp.level) {
          await tx.users.update({
              where: { id: tokenData.oAuthExe.userId! },
              data: { level: level.id }
          });
      }

    } else {
      await tx.decuces.update({
        where: { id: bet.id, version: bet.version, payoutStatus: "pending", status: "waiting", is_locked: false },
        data: {
          resolvedAt: new Date(),
          resolvedReason: "Bet lost - no payout",
          payoutStatus: "not_paid",
          status: "lost",
          version: { increment: 1 },
        },
      });
    }
  });


  console.log("Received data:", data);
  console.log("Received token:", accessToken);


  return NextResponse.json({ message: "Data received successfully" }, { status: 200 });
}