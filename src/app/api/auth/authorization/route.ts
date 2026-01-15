import { PrismaClient } from '@/generated/prisma/client';
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
    const url = req.nextUrl;
    const client_id = url.searchParams.get("client_id");
    const response_type = url.searchParams.get("response_type");
    const redirect_uri = url.searchParams.get("redirect_uri");
    const codeVerifierChallenge = url.searchParams.get("code_verifier_challenge");
    const codeVerifierMethod = url.searchParams.get("code_verifier_method");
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
    if (client_id !== "desktop_app") {
    return NextResponse.json(
        { error: "unauthorized_client" },
        { status: 401 }
    );
    }

    // 3️⃣ Valida redirect_uri
    if (redirect_uri !== "myapp://callback") {
    return NextResponse.json(
        { error: "invalid_redirect_uri" },
        { status: 400 }
    );
    }

    await prisma.oAuthExe.create({
        data: {
            clientId: client_id,
            redirectUri: redirect_uri,
            codeVerifierChallenge: codeVerifierChallenge,
            codeVerifierMethod: codeVerifierMethod,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 min
        }
    });
        
    // 4️⃣ Cria sessão OAuth (cookie httpOnly)
    const res = NextResponse.redirect(`${req.nextUrl.origin}/signIn`);

    res.cookies.set("oauth_session", JSON.stringify({
        client_id,
        redirect_uri,
        codeVerifierChallenge,
    }), {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: 300, // 5 min
    });
    return res;
}