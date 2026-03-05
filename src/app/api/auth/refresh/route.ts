import { prisma } from '@/lib/dataAccessLayer';
import { encrypt } from '@/lib/session';
import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const BASE_URL = process.env.BASE_URL;  
  const redirectTo = req.nextUrl.searchParams.get('redirect') || '/dashboard';

  try {
    const refreshToken = req.cookies.get('refresh_token')?.value;

    if (!refreshToken) {
      return NextResponse.redirect(`${BASE_URL}/auth/signin`);
    }

    const refreshTokenHashed = crypto.createHash('sha256').update(refreshToken).digest('hex');

    const session = await prisma.userSessions.findUnique({
      where: { refreshToken: refreshTokenHashed, expiresAt: { gt: new Date() }, revokedAt: null },
      select: {
        id: true,
        user: {
          select: {
            id: true,
            email: true,
            fullName: true,
            userName: true,
            discriminator: true,
            biografia: true,
            isVerified: true,
            isBanned: true,
          },
        },
      },
    });

    if (!session) {
      return NextResponse.redirect(`${BASE_URL}/auth/signin`);
    }

    const newRefreshToken = `${Date.now()}:${crypto.randomBytes(64).toString('hex')}`;
    const newRefreshTokenHashed = crypto.createHash('sha256').update(newRefreshToken).digest('hex');

    await prisma.userSessions.update({
      where: { id: session.id },
      data: { refreshToken: newRefreshTokenHashed },
    });

    const tokenJWT = await encrypt({
      session_id: session.id,
      user_id: session.user.id,
      email: session.user.email,
      full_name: session.user.fullName,
      user_name: session.user.userName,
      bio: session.user.biografia ?? '',
      discriminator: session.user.discriminator,
      is_verified: session.user.isVerified,
      is_banned: session.user.isBanned,
    });

    const response = NextResponse.redirect(`${BASE_URL}${redirectTo}`);

    response.cookies.set('session_id', tokenJWT, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60, // 1 hora
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    response.cookies.set('refresh_token', newRefreshToken, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 dias
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return response;
  } catch {
    return NextResponse.redirect(`${BASE_URL}/auth/signin`);
  }
}
