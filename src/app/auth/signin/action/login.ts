'use server';

import { signIn, registerUserAuthexe } from '@/lib/dataAccessLayer';
import { cookies, headers } from 'next/headers';
import { encrypt } from '@/lib/session';
import { redirect } from 'next/navigation';


export async function login (email: string, password: string) {
  try {
    const headersList = await headers();

    const cookieStore = await cookies();
    const oauthexe = cookieStore.get('oauth_session');
    const session = await signIn('credentials', { email, password, headersList });
    console.log('Login session:', session);
    
    const encryptedSession = await encrypt({ sessionId: session.sessionId, email: email, userId: session.userId, expiresAt: session.expiry });
    
    await cookieStore.set('session_id', encryptedSession, {
      httpOnly: true,
      path: '/',
      maxAge: Math.floor((session.expiry.getTime() - new Date().getTime()) / 1000),
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    if (oauthexe) {
      const code = JSON.parse(oauthexe.value).code;
      const registeredCode = await registerUserAuthexe(session.userId, code);
      return { success: true, message: 'Login successful', deepLink: "forfeittracker://auth/callback?code=" + code, status: 200  };
    }
    return { success: true, message: 'Login successful.', status: 200 };
  } catch (error: any) {
      if (error.message === 'Invalid credentials.') {
        return { success: false, message: 'Invalid credentials.', status: 401 };
      }else if (error.message === 'Email not verified.') {
        return { success: false, message: 'Email not verified.', status: 403 };
      }else {
        return { success: false, message: error.message || 'Something went wrong.', status: 500 };
      }
  }
}