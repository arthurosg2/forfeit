import { PrismaClient } from '@/generated/prisma/client';
import { decrypt } from '@/lib/session';
import crypto from "crypto";
import { cookies } from "next/headers";

const prisma = new PrismaClient();

export async function verifySession() {
  try {
    const cookieStore = await cookies();
    const encryptedSession = cookieStore.get('sessionId')?.value;
    console.log('Encrypted session from cookie:', encryptedSession);
    if (!encryptedSession) {
      return false
    }

    const sessionPayload = await decrypt(encryptedSession);
    const sessionId = sessionPayload!.sessionId;


    const exist = await prisma.userSessions.findUnique({
        where: { sessionId },
        // include: { user: true },
    })
    // console.log('Session exists:', exist);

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

        return await prisma.$transaction(async (tx) => {
          const user = await tx.users.create({
                  data: {
                      email,
                      password: passwordToStore,
                      userName: username,
                      fullName,
                      age,
                      cpf,
                      phone,
                      createdAt: new Date(),
                      UsersWallet: {
                        create: {
                          balance: '0.00',
                          currency: 'BRL',
                          createdAt: new Date(),
                          updatedAt: new Date(),
                          version: 1,
                          is_locked: false
                        }
                      }
                  }
              });
          return user;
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
        userId: user.id,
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

export async function registerAuthexe(userId: number, codeVerifier: string): Promise<string> {
  const code = `${Date.now()}:${crypto.randomBytes(32).toString('hex')}`;
  const registered = await prisma.oAuthExe.update({
    where: { codeVerifier: codeVerifier }, // id ou outro campo único
    data: {
      status: "pending",
      code: code,
      userId: userId,
    }
  });

  if (!registered) {
    throw new Error('Failed to register authorization code.');
  }
  return code;
}

// token create to password change
export async function tokenCPC(email : string): Promise<string> {

  const token = `${Date.now()}:${crypto.randomBytes(64).toString("hex")}`;
  const tokenHashed = crypto.createHash("sha256").update(token).digest("hex");

  await prisma.usersPasswordChange.create({
    data: {
      token: tokenHashed,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24 horas
      user: {
        connect: { email } 
      }
    }
  });

  return token

}

export async function recoverTokenCPC(tokenHashed: string): Promise<any> {
  try {
    const dataTokenCPC = await prisma.usersPasswordChange.findUnique({
      where: {
        token: tokenHashed,
        usedAt: null,
        expiresAt: {
          gt: new Date()
        }
      },
      include: { user: true }
    });

    if (!dataTokenCPC) {
      throw new Error('Token inválido, expirado ou já utilizado.');
    }

    return dataTokenCPC;
  } catch (error) {
    throw error;
  }
}

export async function updatePasswordAndTokenCPC(dataTokenCPC: any, passwordToUpdate: string): Promise<boolean> {
  try {

    await prisma.users.update({
      where: { id: dataTokenCPC.userId },
      data: { password: passwordToUpdate }
    });

    await prisma.usersPasswordChange.update({
      where: { id: dataTokenCPC.id },
      data: { usedAt: new Date() }
    });

    return true;
  } catch (error) {
    throw error;
  }
}

// token create to verify email
export async function tokenCVE(email : string): Promise<string> {
  try {
    const token = `${Date.now()}:${crypto.randomBytes(64).toString("hex")}`;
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
    
    return token
  } catch (error) {
    throw error;
  }
}

export async function recoverTokenCVE(tokenHashed: string): Promise<any> {
  try {
    const dataTokenCVE = await prisma.usersEmailVerifications.findUnique({
      where: {
        token: tokenHashed,
        usedAt: null,
        expiresAt: {
          gt: new Date()
        }
      },
      include: { user: true }
    });

    if (!dataTokenCVE) {
        throw new Error('Token inválido, expirado ou já utilizado.');
    }

    return dataTokenCVE;
  } catch (error) {
    throw error;
  }
}

export async function updateVerivyAndTokenCVE(dataTokenCVE: any): Promise<boolean> {
  try {
    await prisma.users.update({
      where: { id: dataTokenCVE.userId },
      data: { isVerified: true }
    });

    await prisma.usersEmailVerifications.update({
      where: { id: dataTokenCVE.id },
      data: { usedAt: new Date() },
    });

    return true;
  } catch (error) {
    throw error;
  }
}

export async function createSessionWithoutPassword(userId: number) {
  try {
    const session = await prisma.userSessions.create({
      data: {
        userId: userId,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7) // 7 dias
      }
    });
    
    return session
  } catch (error) {
    throw error;
  }
}