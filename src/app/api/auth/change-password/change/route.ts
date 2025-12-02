import { NextResponse, NextRequest } from "next/server";
import { PrismaClient } from '@/generated/prisma/client';
import crypto from "crypto";
const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    try {
        const { token, newPassword } = await req.json();

        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHashed = crypto.pbkdf2Sync(newPassword, salt, 100000, 64, 'sha512').toString('hex');
        const passwordToStore = `${salt}:${passwordHashed}`;

        if (!token) {
            return NextResponse.json({ error: 'Token is required.' }, { status: 400 });
        }

        const tokenHashed = crypto.createHash("sha256").update(token).digest("hex");

        const resetRequest = await prisma.usersPasswordChange.findUnique({
            where: { token: tokenHashed },
            include: { user: true }
        });

        if (!resetRequest) {
            return NextResponse.json({ error: 'Invalid token.' }, { status: 400 });
        }
        if (resetRequest.usedAt) {
            return NextResponse.json({ error: 'Token has already been used.' }, { status: 400 });
        }
        if (resetRequest.expiresAt < new Date()) {
            return NextResponse.json({ error: 'Token has expired.' }, { status: 400 });
        }

        await prisma.users.update({
            where: { userId: resetRequest.userId },
            data: { password: passwordToStore
                
             } // Ideally, hash the password before storing
        });
        
        await prisma.usersPasswordChange.update({
            where: { ChangeId: resetRequest.ChangeId },
            data: { usedAt: new Date() },
        });
        
        return NextResponse.json({ status: 'Token is valid.', email: resetRequest.user.email }, { status: 200 });
    } catch (error) {
        throw error;
    }
}