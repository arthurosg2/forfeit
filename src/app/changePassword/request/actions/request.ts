'use server';

import { tokenCPC } from '@/lib/dataAccessLayer';
import { getPasswordChangeHtml as EmailTemplate } from '@/utils/email/templates/templateEmailChangePassword';
import { use } from 'react';
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function request (email: string) {
try {
    const tokenCPCValue = await tokenCPC(email);

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['uriel.andrade@autopapo.com.br'],
      subject: 'verifique seu e-mail',
      html: EmailTemplate(`http://localhost:3000/change-password/verify?token=${tokenCPCValue}`),
    });

    if (error) {
      console.log('Error sending email verification:', error);
      return { error: error.message, status: 400 };
    }

    return { success: true, status: 200 };
  }catch (error) {
    console.log('Error in POST /api/auth/verifyEmail/send:', error);
    throw error;
  }
}