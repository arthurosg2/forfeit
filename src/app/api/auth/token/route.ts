import { PrismaClient } from '@/generated/prisma/client';
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
    try {
        console.log('Received request to /api/auth/token');
        const params = await req.json();
        const { grant_type, response_type, client_id, redirect_uri, code, code_verifier } = params;
        if (!code || 
            !code_verifier ||
            !grant_type ||
            !grant_type ||
            !response_type ||
            !client_id ||
            !redirect_uri
        ) {
            return NextResponse.json({ message: 'Missing params' }, { status: 400 });
        }
        if (grant_type !== 'authorization_code' || response_type !== 'access_token') {
            return NextResponse.json({ message: 'Invalid grant_type or response_type' }, { status: 400 });
        }
        if (redirect_uri !== 'forfeittracker://auth/callback/') {
            return NextResponse.json({ message: 'Invalid redirect_uri' }, { status: 400 });
        }
        if (client_id !== '241024071000-forfeit.trackerexeuserauth.com') {
            return NextResponse.json({ message: 'Unauthorized client' }, { status: 401 });
        }
        console.log({ grant_type, response_type, client_id, redirect_uri, code, code_verifier });

        const code_verifier_hash = await crypto.subtle.digest(
            "SHA-256",
            new TextEncoder().encode(code_verifier)
        )
        const code_verifier_challenge = btoa(String.fromCharCode(...new Uint8Array(code_verifier_hash)))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '');

        console.log({ 'code_verifier_challenge': code_verifier_challenge });
        const oAuthExe = await prisma.oAuthExe.findFirst({
            where: {
                code: code,
                codeVerifierChallenge: code_verifier_challenge,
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
                // Salvar access token
                const createdToken = await tx.oAuthExeAccessToken.create({
                    data: {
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

                return createdToken.token;
            } catch (error) {
                await tx.oAuthExe.update({
                    where: { id: oAuthExe.id },
                    data: { status: "error" }
                });
                throw error;
            }
        });
        console.log('Generated access token:', accessToken);
        return NextResponse.json({ success: true, message: 'Access token generated successfully', access_token: accessToken }, { status: 200 });
    } catch (error: any) {
        console.log('Erro no endpoint /api/auth/token:', error);
        return NextResponse.json({ success: false, message: 'Erro ao processar requisição', error: error.message }, { status: 500 });
    }
}