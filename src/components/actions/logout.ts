'use server'
import { cookies } from 'next/headers'
import { revokeSession } from '@/lib/dataAccessLayer';
import { refresh } from 'next/cache';

export async function logout() {
  try {
    const cookieStore = await cookies()
    revokeSession(cookieStore.get('refresh_token')?.value || '');

    cookieStore.delete('session_id')
    cookieStore.delete('refresh_token')

    return { success: true, message: 'Logged out successfully.', status: 200 }
    } catch (error) {
        try {
            const cookieStore = await cookies()
            cookieStore.delete('session_id')
            cookieStore.delete('refresh_token')
            return { success: true, message: 'Logged out successfully, but failed to revoke session.', status: 200 }
        } catch (cookieError) {
            console.error('Failed to clear cookies during logout:', cookieError)
            return { success: false, message: 'Logout failed and failed to clear cookies.', status: 500 }
        }
    } 
    

}