import { PrismaClient } from '@/generated/prisma/client';
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
    try {
        const params = await req.json();
        const { code, codeVerifierChallenge } = params;

        if (!code || !codeVerifierChallenge) {
            return NextResponse.json({ message: 'Missing code or verification' }, { status: 400 });
        }

        const oAuthExe = await prisma.oAuthExe.findFirst({
            where: {
                code: code,
                codeVerifierChallenge: codeVerifierChallenge,
                status: "pending",
                expiresAt: {
                    gt: new Date()
                }
            }
        });
        if (!oAuthExe) {
            return NextResponse.json({ message: 'Invalid or expired code' }, { status: 400 });
        }

        const accessToken = await prisma.$transaction(async (tx) => {
            try {
                // Gerar access token
                const accessToken = Math.random().toString(36).substring(2);

                // Salvar access token
                await tx.oAuthExeAccessToken.create({
                    data: {
                        token: accessToken,
                        clientId: oAuthExe.clientId,
                        oAuthExeId: oAuthExe.id,
                        expiresAt: new Date(Date.now() + 60 * 60 * 1000) // 1 hora
                    }
                });

                // Marcar o código como usado
                await tx.oAuthExe.update({
                    where: { id: oAuthExe.id },
                    data: { status: "used" }
                });

                return accessToken;
            } catch (error) {
                await tx.oAuthExe.update({
                    where: { id: oAuthExe.id },
                    data: { status: "error" }
                });
                throw error;
            }
        });

        return NextResponse.json({ success: true, message: 'Access token generated successfully', access_token: accessToken }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ success: false, message: 'Erro ao processar requisição', error: error.message }, { status: 500 });
    }
}