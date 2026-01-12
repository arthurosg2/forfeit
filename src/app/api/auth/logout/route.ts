import { deleteSession } from '@/lib/session';
import { NextResponse, NextRequest } from 'next/server';

export async function GET(req : NextRequest) {
    try {
        await deleteSession();
        
        return NextResponse.json({ success: true, message: 'Logged out successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error during logout:', error);
        return NextResponse.json({ success: false, message: 'Error during logout' }, { status: 500 });
    }
}
