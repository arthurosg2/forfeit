'use server';

import { recoverTokenCPC } from "@/lib/dataAccessLayer";
import { updatePasswordAndTokenCPC } from "@/lib/dataAccessLayer";
import crypto from "crypto";

export async function change (token: string, newPassword: string) {
    try {

        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHashed = crypto.pbkdf2Sync(newPassword, salt, 100000, 64, 'sha512').toString('hex');
        const passwordToUpdate = `${salt}:${passwordHashed}`;

        if (!token) {
            return { error: 'Token is required.' , status: 400 };
        }

        const tokenHashed = crypto.createHash("sha256").update(token).digest("hex");

        const dataTokenCPC = await recoverTokenCPC(tokenHashed);

        if (await updatePasswordAndTokenCPC(dataTokenCPC, passwordToUpdate)) {
            return { success: true, message: 'Password updated successfully.', status: 200 };
        } else {
            return { success: false, message: 'Failed to update password.', status: 500 };
        }

    } catch (error: any) {
        return { success: false, message: error.message, status: 400 };
    }
}