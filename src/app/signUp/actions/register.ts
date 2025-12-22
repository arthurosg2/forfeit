'use server';

import { SignUp } from '@/lib/dataAccessLayer';
import { logger } from '@/utils/logger';
import { Resend } from "resend";
import { tokenCVE } from "@/lib/dataAccessLayer";
import { getEmailVerificationHtml as EmailTemplate } from '@/utils/email/templates/templateEmailVerifyAccount';


const resend = new Resend(process.env.RESEND_API_KEY);

export async function register (email: string, password: string, username: string, fullName: string, age: number, cpf: string, phone: string) {
    try {
      const result = await SignUp(email, password, username, fullName, age, cpf, phone);
      console.log('User registered:', result);
      
      const status = await resendVerificationEmail(email);
      if (status.success) {
        return { success: true, message: 'User registered successfully.', status: 200 };
      } else {
        logger.error('Failed to send verification email');
        return { success: false, message: 'User registered but failed to send verification email.', status: 500 };
      }
      // const response = await fetch(`${req.nextUrl.origin}/api/auth/signIn`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({ email, password })
      // });
      
      // if (!response.ok) {
      //   return NextResponse.redirect(`${req.nextUrl.origin}/signIn`, { status: 303 });
      // }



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

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['uriel.andrade@autopapo.com.br'],
      subject: 'verifique seu e-mail',
      html: EmailTemplate(`http://localhost:3000/api/auth/verifyEmail/verify?token=${tokenCVEValue}`),
    });

    if (error) {
      console.log('Error sending email verification:', error);
      return {success: false, message: error.message, status: 500 };
    }

    return { success: true, message: 'Verification email sent successfully.', status: 200 };
}