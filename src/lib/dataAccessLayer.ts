import { PrismaClient } from '@/generated/prisma/client';
import crypto from "crypto";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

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
    
    const refreshToken = `${Date.now()}:${crypto.randomBytes(64).toString("hex")}`;
    const refreshTokenHashed = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await prisma.userSessions.create({
      data: {
        refreshToken: refreshTokenHashed,
        ip,
        userAgent,
        secChUaPlatform,
        acceptLanguage,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
        user: {
          connect: { id: user.id }
        }
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            fullName: true,
            userName: true,
            discriminator: true,
            biografia: true,
            isVerified: true,
            isBanned: true,
          }
        }
      }
    });

    return { session_id: session.id,
          refresh_token: refreshToken,
          user_id: session.user.id, 
          email: session.user.email, 
          full_name: session.user.fullName, 
          user_name: session.user.userName, 
          discriminator: session.user.discriminator, 
          bio: session.user.biografia,
          is_verified: session.user.isVerified, 
          is_banned: session.user.isBanned, 
      };  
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

    const refreshToken = `${Date.now()}:${crypto.randomBytes(64).toString("hex")}`;
    const refreshTokenHashed = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await prisma.userSessions.create({
      data: {
        refreshToken: refreshTokenHashed,
        ip,
        userAgent,
        secChUaPlatform,
        acceptLanguage,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7), // 7 days
        user: {
          connect: { id: userId }
        }
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            fullName: true,
            userName: true,
            discriminator: true,
            biografia: true,
            isVerified: true,
            isBanned: true,
          }
        }
      }
    });

    return { sessionId: session.id,
          refreshToken: refreshToken,
          user_id: session.user.id, 
          email: session.user.email, 
          full_name: session.user.fullName, 
          user_name: session.user.userName, 
          discriminator: session.user.discriminator, 
          bio: session.user.biografia,
          is_verified: session.user.isVerified, 
          is_banned: session.user.isBanned, 
        };  
  }catch (error) {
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

export async function getXpRequiredForNextLevel(nextLevelXp: number) {
  try {
    const levelInfo = await prisma.levels.findUnique({
      where: { id: nextLevelXp },
      select: { xpRequired: true }
    });

    if (!levelInfo) {
      throw new Error('Level info not found for level: ' + nextLevelXp);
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

export async function getCurrentXpAndLevel(userId: number) {
  try {    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: {
        xp: true,
        level: true,
      },
    });

    if (!user) {
      throw new Error('User not found for ID: ' + userId);
    }

    return {
      current_xp: user.xp,
      current_level: user.level
    };
  } catch (error) {
    throw error;
  }
}

export async function revokeSession(refreshToken: string) {
  try {
    await prisma.userSessions.delete({
      where: {
        refreshToken: refreshToken
      }
    });
  } catch (error) {
    throw error;
  }
}
