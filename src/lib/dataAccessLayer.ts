import { PrismaClient } from '@/generated/prisma/client';
import { decrypt } from '@/lib/session';
import crypto from "crypto";
import { cookies } from "next/headers";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export async function verifySession() {
  try {
    const cookieStore = await cookies();
    const encryptedSession = cookieStore.get('session_id')?.value;
    console.log('Encrypted session from cookie:', encryptedSession);
    if (!encryptedSession) {
      return false
    }

    const sessionPayload = await decrypt(encryptedSession);
    const sessionId = sessionPayload!.sessionId;


    const session = await prisma.userSessions.findUnique({
        where: { id: sessionId },
        include: {
          user: {
            select: {
              id: true,
              userName: true,
              fullName: true,
              email: true,
              discriminator: true,
              xp: true,
              level: true,
              bio: true,
              createdAt: true,
              isVerified: true,
            }
          }
        }
    })
    // console.log('Session exists:', exist);
    
    if (!session) {
      return false
    }

    return { sessionId: session.id, userId: session.user.id, email: session.user.email, fullName: session.user.fullName, userName: session.user.userName, isVerified: session.user.isVerified, discriminator: session.user.discriminator, createdAt: session.user.createdAt, xp: session.user.xp, level: session.user.level };
  }catch (error) {
    throw error;
  }
}

export async function SignUp(email: string, password: string, username: string, fullName: string, age: number, cpf: string, phone: string) {
    try {
        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHashed = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
        const passwordToStore = `${salt}:${passwordHashed}`;

        const discriminator = Math.floor(Math.random() * 10000).toString().padStart(4, '0');

        return await prisma.$transaction(async (tx) => {
          const user = await tx.users.create({
                  data: {
                      email,
                      password: passwordToStore,
                      userName: username,
                      discriminator: '#' + discriminator,
                      fullName,
                      xp: 0,
                      level: 1,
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

export async function signIn(type: string, { email, password, headersList }: { email: string, password: string, headersList: Headers }) {
  console.log(`SignIn called with type: ${email}`);
  try {
    const ip = headersList.get('x-forwarded-for')?.split(',')[0]?.replace('::ffff:', '') || 'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';
    const secChUaPlatform = headersList.get('sec-ch-ua-platform') || 'unknown';
    const acceptLanguage = headersList.get('accept-language') || 'unknown';

    const user = await prisma.users.findUnique({
      where: { email: email }
    });
    
    if (!user) {
      throw new Error('Invalid credentials.');
    }
    //if (!user.isVerified) {
    //  throw new Error('Email not verified.');
    //}

    console.log(password, user.password);
    const [salt, hashSalvo] = user.password.split(':');
    const hashDigitado = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
    if (hashDigitado !== hashSalvo) {
      throw new Error('Invalid credentials.');
    }

    const session = await prisma.userSessions.create({
      data: {
        userId: user.id,
        ip,
        userAgent,
        secChUaPlatform,
        acceptLanguage,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7) // 7 days
      }
    }); 
    console.log(session);
    return {sessionId: session.id, userId: session.userId, expiry: session.expiresAt};
  }catch (error) {
    throw error;
  }
}

export async function registerUserAuthexe(sessionId: string, code: string): Promise<string> {

  const userId = await prisma.userSessions.findUnique({
    where: { id: sessionId },
    select: { userId: true }
  });

  const registered = await prisma.oAuthExe.update({
    where: { code: code }, // id ou outro campo único
    data: {
      status: "pending",
      userId: userId!.userId,
    }
  });

  if (!registered) {
    throw new Error('Failed to register authorization code.');
  }
  return code;
}

// token create to password change
export async function tokenCPC(email : string): Promise<string> {

  console.log('Generating token for email:', email);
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

export async function updateVerifyAndTokenCVE(dataTokenCVE: any): Promise<boolean> {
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

export async function createSessionWithoutPassword(userId: number, headersList: Headers) {
  try {
    const ip = headersList.get('x-forwarded-for')?.split(',')[0]?.replace('::ffff:', '') || 'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';
    const secChUaPlatform = headersList.get('sec-ch-ua-platform') || 'unknown';
    const acceptLanguage = headersList.get('accept-language') || 'unknown';

    const session = await prisma.userSessions.create({
      data: {
        userId: userId,
        ip,
        userAgent,
        secChUaPlatform,
        acceptLanguage,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7) // 7 dias
      }
    });
    
    return session
  } catch (error) {
    throw error;
  }
}

export async function getUserWalletAllInfo(userId: number) {
  try {
    const wallet = await prisma.usersWallet.findUnique({
      where: { userId: userId },
      select: {
        balance: true,
        currency: true,
        transactions: {
          select: {
            reason: true,
            amount: true,
          },
        },
      },
    });
    if (!wallet) {
      throw new Error('Wallet not found for user ID: ' + userId);
    }
    const deposits = wallet.transactions.filter(txn => txn.reason === 'deposit');
    const totalDeposits = deposits.reduce((sum, dep) => sum + Number(dep.amount), 0);

    const withdrawals = wallet.transactions.filter(txn => txn.reason === 'withdrawal');
    const totalWithdrawals = withdrawals.reduce((sum, wd) => sum + Number(wd.amount), 0);
    
    // Retorna novo objeto com balance como number
    return {
      balance: wallet.balance.toNumber(),
      currency: wallet.currency,
      totalDeposits: totalDeposits,
      totalWithdrawals: totalWithdrawals
    };
  } catch (error) {
    throw error;
  }
}

export async function getGamesOdds() {
  try {
    const gameOdds = await prisma.gamesOdds.findMany({
      where: { isActive: true },
      select: {
        id: true,
        game: true,
        description: true,
        odd: true,
        type: true,
        difficulty: true,
      },
    });
    
    return gameOdds.map(o => ({
      ...o,
      odd: o.odd.toNumber()
    }));
  } catch (error) {
    throw error;
  }
}

export async function getXpRequiredForNextLevel(level: number) {
  try {
    const levelInfo = await prisma.levels.findUnique({
      where: { id: level },
      select: { xpRequired: true }
    });

    if (!levelInfo) {
      throw new Error('Level info not found for level: ' + level);
    }

    return levelInfo.xpRequired;
  } catch (error) {
    throw error;
  }
}

export async function getSteamConnect(userId: number) {
  try {
    const steamConnection = await prisma.steamConnections.findUnique({
      where: { userId: userId },
      select: {
        steamId: true,
        personaName: true,
        profileUrl: true,
        isBanned: true,
      },
    });

    return steamConnection;
  } catch (error) {
    throw error;
  }
}