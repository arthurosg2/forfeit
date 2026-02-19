import { PrismaClient } from '@/generated/prisma/client';
import { encrypt } from '@/lib/session';
import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { recoverTokenCVE } from "@/lib/dataAccessLayer";
import { updateVerifyAndTokenCVE, createSessionWithoutPassword } from '@/lib/dataAccessLayer';


const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  try {
    const URL = req.nextUrl;
    const token = URL.searchParams.get('token');
    
    if (!token) {
      return NextResponse.redirect(`${req.nextUrl.origin}/auth/signin?error=token_missing`, { status: 303 });
    }
    
    const tokenHashed = crypto.createHash("sha256").update(token).digest("hex");

    const dataTokenCVE = await recoverTokenCVE(tokenHashed);
    console.log('Data Token CVE:', dataTokenCVE);
    
    const session = await createSessionWithoutPassword(dataTokenCVE.user.id, req.headers);
    
    // Encripta e salva a sessão no cookie
    const cookieStore = await cookies();
    const encryptedSession = await encrypt({ 
      sessionId: session.id.toString(), 
      email: dataTokenCVE.user.email, 
      userId: session.userId, 
      expiresAt: session.expiresAt 
    });
    
    cookieStore.set('session_id', encryptedSession, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: Math.floor((session.expiresAt.getTime() - new Date().getTime()) / 1000),
    });

    if (!await updateVerifyAndTokenCVE(dataTokenCVE)) {
      return NextResponse.json({ error: 'Failed to verify email.' }, { status: 500 });
    }

    // Redireciona para o dashboard já autenticado
    return NextResponse.redirect(`${req.nextUrl.origin}/dashboard`, { status: 303 });
    
  } catch (error) {
    console.log('Error in GET /api/auth/verifyEmail/verify:', error);
    return NextResponse.redirect(`${req.nextUrl.origin}/auth/signin?error=verification_failed`, { status: 303 });
  }
}