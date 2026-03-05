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
    
    const tokenJWT = await encrypt({ session_id: session.session_id, 
      user_id: session.user_id, 
      email: session.email, 
      full_name: session.full_name, 
      user_name: session.user_name, 
      bio: session.bio ?? '',
      discriminator: session.discriminator, 
      is_verified: session.is_verified, 
      is_banned: session.is_banned, 
    });
    
    await cookieStore.set('session_id', tokenJWT, {
        httpOnly: true,
        path: '/',
        maxAge: Math.floor((60 * 60)),// 1 hour
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      });

      await cookieStore.set('refresh_token', session.refresh_token, {
        httpOnly: true,
        path: '/',
        maxAge: Math.floor((60 * 60 * 24 * 7)),// 7 days
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      });

    if (oauthexe) {
      const code = JSON.parse(oauthexe.value).code;
      const registeredCode = await registerUserAuthexe(session.session_id, code);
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