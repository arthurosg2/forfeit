'use server';

import { SignUp } from '@/lib/dataAccessLayer';
import { logger } from '@/utils/logger';
import { Resend } from "resend";
import { tokenCVE } from "@/lib/dataAccessLayer";
import { getEmailVerifyTemplate } from '@/utils/email/templates/emailVerifyTemplate';

import { signIn} from '@/lib/dataAccessLayer';
import { encrypt } from '@/lib/session';
import { headers, cookies} from 'next/headers';

export async function register (email: string, password: string, username: string, fullName: string, age: number, cpf: string, phone: string) {
  try {
    const result = await SignUp(email, password, username, fullName, age, cpf, phone);
    console.log('User registered:', result);
    
    const headersList = await headers();
    const cookieStore = await cookies();
    
    const status = await resendVerificationEmail(email);
    if (status.success) {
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
      
      return { success: true, message: 'User registered successfully.', status: 200 };
    } else {
      logger.error('Failed to send verification email');
      return { success: false, message: 'User registered but failed to send verification email.', status: 500 };
    }
    // return response;
  } catch (error: any) {
      if (error.code === 'P2002') {
        return { success: false, message: 'Esse usuário já existe!', status: 400 };
      }
      logger.error(error);
      console.log('Error during sign up:', error);
      return { success: false, message: error.message || 'Internal Server Error', status: 500 };
  }

}

async function resendVerificationEmail(email: string) {

    const tokenCVEValue = await tokenCVE(email);
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['uriel.andrade@autopapo.com.br'],
      subject: 'verifique seu e-mail',
      html: getEmailVerifyTemplate(`${process.env.BASE_URL}/api/auth/verify-email/verify?token=${tokenCVEValue}`),
    });

    if (error) {
      console.log('Error sending email verification:', error);
      return {success: false, message: error.message, status: 500 };
    }

    return { success: true, message: 'Verification email sent successfully.', status: 200 };
}