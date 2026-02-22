import { getUserWalletAllInfo } from '@/lib/dataAccessLayer';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest){
    try {
        const body = await req.json();
        const userId = body.userId; // Agora pega o userId corretamente
        const walletInfo = await getUserWalletAllInfo(userId);

        console.log('Wallet info retrieved:', walletInfo);
        return NextResponse.json(walletInfo, { status: 200 });
    } catch (error) {
        console.error('Error retrieving wallet info:', error);
        return NextResponse.json({ error: 'Failed to retrieve wallet info' }, { status: 500 });
    }
}