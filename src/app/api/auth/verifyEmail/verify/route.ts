import { PrismaClient } from '@/generated/prisma/client';
import { encrypt } from '@/lib/session';
import crypto from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const token = url.searchParams.get('token');
    
    if (!token) {
      return NextResponse.redirect(`${req.nextUrl.origin}/signIn?error=token_missing`, { status: 303 });
    }
    
    const tokenHashed = crypto.createHash("sha256").update(token).digest("hex");
    console.log('Verifying token:', token);
    console.log(tokenHashed);

    const verification = await prisma.usersEmailVerifications.findUnique({
      where: { token: tokenHashed },
      include: { user: true }
    });
    
    if (!verification) {
      return NextResponse.redirect(`${req.nextUrl.origin}/signIn?error=token_invalid`, { status: 303 });
    }
    if (verification.usedAt) {
      return NextResponse.redirect(`${req.nextUrl.origin}/signIn?error=token_already_used`, { status: 303 });
    }
    if (verification.expiresAt < new Date()) {
      return NextResponse.redirect(`${req.nextUrl.origin}/signIn?error=token_expired`, { status: 303 });
    }

    await prisma.users.update({
      where: { userId: verification.userId },
      data: { isVerified: true }
    });

    await prisma.usersEmailVerifications.update({
      where: { verificationId: verification.verificationId },
      data: { usedAt: new Date() },
    });


    // Cria a sessão diretamente (sem precisar da senha)
    const session = await prisma.userSessions.create({
      data: {
        userId: verification.user.userId,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7) // 7 dias
      }
    });

    // Encripta e salva a sessão no cookie
    const cookieStore = await cookies();
    const encryptedSession = await encrypt({ 
      sessionId: session.sessionId.toString(), 
      email: verification.user.email, 
      userId: session.userId, 
      expiresAt: session.expiresAt 
    });
    
    cookieStore.set('sessionId', encryptedSession, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 dias
    });

    // Redireciona para o dashboard já autenticado
    return NextResponse.redirect(`${req.nextUrl.origin}/dashboard`, { status: 303 });
    
  } catch (error) {
    console.log('Error in GET /api/auth/verifyEmail/verify:', error);
    return NextResponse.redirect(`${req.nextUrl.origin}/signIn?error=verification_failed`, { status: 303 });
  }
}