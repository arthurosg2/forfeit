import 'server-only';

import { verifySession } from '@/lib/dataAccessLayer';
import { redirect } from 'next/navigation';
import Register from './register';

export default async function DashboardPage() {
    const session = await verifySession()
    console.log('Session found ');
    if (session){
        redirect('/dashboard')
    }

    return <Register/>
}
