import 'server-only';

import { verifySession } from '@/lib/dataAccessLayer';
import { redirect } from 'next/navigation';
import Board from './board/page';
export default async function DashboardPage() {
    const session = await verifySession()
        console.log('Session found ');
        if (session){
            return <Board/>
        }
        
        redirect('/auth/signin')
}