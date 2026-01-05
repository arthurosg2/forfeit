'use server';

import { signIn } from '@/lib/dataAccessLayer';
import { cookies } from 'next/headers';
import { encrypt } from '@/lib/session';
import crypto from "crypto";


export async function login (email: string, password: string, params?: string) {
  try {
    const session = await signIn('credentials', { email, password });
    console.log('Login session:', session);

    const encryptedSession = await encrypt({ sessionId: session.sessionId, email: email, userId: session.userId, expiresAt: session.expiry });
    
    const cookieStore = await cookies();
    await cookieStore.set('sessionId', encryptedSession, {
      httpOnly: true,
      path: '/',
      maxAge: Math.floor((session.expiry.getTime() - new Date().getTime()) / 1000),
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    if (params) {
      console.log('Params:', params);
      const code = `AUT-${Date.now()}-${crypto.randomBytes(6).toString("hex")}`
      
    }
    return { success: true, message: 'Login successful.', status: 200 };
  } catch (error: any) {
     if (error.type === 'CredentialsSignin') {
      return { success: false, message: 'Invalid credentials.', status: 401 };
    } else {
      return { success: false, message: 'Something went wrong.', status: 500 };
    }
  }
}