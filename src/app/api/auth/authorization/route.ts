import { verifySession } from '@/lib/dataAccessLayer';
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from '@/generated/prisma/client';
import { registerUserAuthexe } from '@/lib/dataAccessLayer';


const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
    try {
        const url = req.nextUrl;
        const client_id = url.searchParams.get("client_id");
        const response_type = url.searchParams.get("response_type");
        const redirect_uri = url.searchParams.get("redirect_uri");
        const codeVerifierChallenge = url.searchParams.get("code_verifier_challenge");
        const codeVerifierMethod = url.searchParams.get("code_verifier_challenge_method");
        // 1️⃣ Validações mínimas
        if (
        !client_id ||
        response_type !== "code" ||
        !redirect_uri ||
        !codeVerifierChallenge ||
        codeVerifierMethod !== "S256"
        ) {
        return NextResponse.json(
            { error: "invalid_request" },
            { status: 400 }
        );
        }

        // 2️⃣ Valida o client (exemplo simples)
        if (client_id !== "241024071000-forfeit.trackerexeuserauth.com") {
        return NextResponse.json(
            { error: "unauthorized_client" },
            { status: 401 }
        );
        }

        // 3️⃣ Valida redirect_uri
        if (redirect_uri !== "forfeittracker://auth/callback/") {
        return NextResponse.json(
            { error: "invalid_redirect_uri" },
            { status: 400 }
        );
        }

        const oAuthExe = await prisma.oAuthExe.create({
            data: {
                clientId: client_id,
                redirectUri: redirect_uri,
                codeVerifierChallenge: codeVerifierChallenge,
                codeVerifierMethod: codeVerifierMethod,
                expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 min
            }
        });
            
        if(req.cookies.get("session_id")) {
            const session = await verifySession();
            if (session) {
                await registerUserAuthexe(session.sessionId, oAuthExe.code!);
                return NextResponse.redirect(`${redirect_uri}?code=${oAuthExe.code}`);
            }
        }

        // 4️⃣ Cria sessão OAuth (cookie httpOnly)
        const res = NextResponse.redirect(`https://8071-2804-2488-7086-310-f420-23b1-9bf8-b8c7.ngrok-free.app/login`);

            

        res.cookies.set("oauth_session", JSON.stringify({
            client_id,
            redirect_uri,
            code: oAuthExe.code,
        }), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/login",
            maxAge: 300, // 5 min
        });
        return res;
    } catch (error: any) {
        console.log('Error in GET /api/auth/authorization:', error.message);
        return NextResponse.json(
            { error: error.message || 'internal_server_error' },
            { status: 500 }
        );
    }
}