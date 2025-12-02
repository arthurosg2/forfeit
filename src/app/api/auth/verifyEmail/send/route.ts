import { getEmailVerificationHtml as EmailTemplate } from '@/utils/email/templates/templateEmailVerifyAccount';
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { PrismaClient } from '@/generated/prisma/client';
import crypto from "crypto";

const prisma = new PrismaClient();

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    const token = crypto.randomBytes(64).toString("hex");
    const tokenHashed = crypto.createHash("sha256").update(token).digest("hex");

    await prisma.usersEmailVerifications.create({
      data: {
        token: tokenHashed,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24 horas
        user: {
          connect: { email } 
        }
      }
    });

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: [email],
      subject: 'verifique seu e-mail',
      html: EmailTemplate(`http://localhost:3000/api/auth/verifyEmail/verify?token=${token}`),
    });

    if (error) {
      console.log('Error sending email verification:', error);
      return NextResponse.json(error, { status: 400 });
    }

    return NextResponse.json({ status: 200 });
  }catch (error) {
    console.log('Error in POST /api/auth/verifyEmail/send:', error);
    throw error;
  }
}