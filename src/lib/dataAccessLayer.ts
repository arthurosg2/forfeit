import {PrismaClient} from '@/generated/prisma/client';
import { decrypt } from '@/lib/session';
import { cookies } from "next/headers";
import crypto from "crypto";

const prisma = new PrismaClient();

export async function verifySession() {
  try {
    const cookieStore = await cookies();
    const encryptedSession = cookieStore.get('sessionId')?.value;
    console.log('Encrypted session from cookie:', encryptedSession);
    if (!encryptedSession) {
      console.log('No sessionId cookie found');
        const error: any = new Error('No session.');
        error.type = 'NoSession';
        throw error;
    }

    const sessionPayload = await decrypt(encryptedSession);
    const sessionId = sessionPayload!.sessionId;


    const exist = await prisma.userSessions.findUnique({
        where: { sessionId },
        // include: { user: true },
    })
    // console.log('Session exists:', exist);
    if (!exist) {
      console.log('No session found');
        const error: any = new Error('No session.');
        error.type = 'NoSession';
        throw error;
    }

    return exist
  }catch (error) {
    throw error;
  }
}

export async function SignUp(email: string, password: string, username: string, fullName: string, age: number, cpf: string, phone: string) {
    try {
        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHashed = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
        const passwordToStore = `${salt}:${passwordHashed}`;

        return await prisma.users.create({
            data: {
                email,
                password: passwordToStore,
                userName: username,
                fullName,
                age,
                cpf,
                phone,
                createdAt: new Date(),
            }
        });
    } catch (error) {
        throw error;
    }
}

export async function signIn(type: string, { email, password }: { email: string, password: string }) {
  console.log(`SignIn called with type: ${email}`);
  try {
    const user = await prisma.users.findUnique({
      where: { email }
    });
    
    if (!user) {
      const error: any = new Error('Invalid credentials.');
      error.type = 'CredentialsSignin';
      throw error;
    }
    console.log(password, user.password);
    const [salt, hashSalvo] = user.password.split(':');
    const hashDigitado = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
    if (hashDigitado !== hashSalvo) {
      const error: any = new Error('Invalid credentials.');
      error.type = 'CredentialsSignin';
      throw error;
    }

    const session = await prisma.userSessions.create({
      data: {
        userId: user.userId,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7) // 7 days
      }
    }); 
    console.log(session);
    return {sessionId: session.sessionId, userId: session.userId, expiry: session.expiresAt};
  }catch (error) {
    throw error;
  }
}