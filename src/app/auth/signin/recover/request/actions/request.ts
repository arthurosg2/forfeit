'use server';

import { tokenCPC } from '@/lib/dataAccessLayer';
import { getRecoverTemplate } from '@/utils/email/templates/recoverTemplate';
import { use } from 'react';
import { Resend } from "resend";


export async function request (email: string) {
  try {
    const tokenCPCValue = await tokenCPC(email);
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['uriel.andrade@autopapo.com.br'],
      subject: 'verifique seu e-mail',
      html: getRecoverTemplate(`${process.env.BASE_URL}/recover/verify?token=${tokenCPCValue}`),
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