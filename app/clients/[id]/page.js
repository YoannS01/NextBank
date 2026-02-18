import Link from 'next/link';
import { Suspense } from 'react';
import { ClientInfo } from '@/app/components/ClientInfo';
import { AccountsList, TotalBalance } from '@/app/components/AccountsList';
import { CreateAccountForm } from '@/app/components/CreateAccountForm';
import { ClientDetailSkeleton } from '@/app/components/Skeletons';

export const metadata = {
    title: 'Détail Client',
};

async function ClientHeader({ clientId }) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/clients/${clientId}`, {
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Client non trouvé');
    }

    const client = await response.json();

    return (
        <h1 className="text-3xl font-bold mb-4">
            {client.first_name} {client.last_name}
        </h1>
    );
}

export default async function ClientDetail({ params }) {
    const { id: clientId } = await params;

    return (
        <main className="p-8">
            <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
                ← Retour
            </Link>

            <div className="mt-6">
                <Suspense fallback={<div className="h-10 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div>}>
                    <ClientHeader clientId={clientId} />
                </Suspense>

                <Suspense fallback={<div className="bg-gray-100 p-4 rounded-lg mb-8 animate-pulse"><div className="h-4 bg-gray-200 rounded"></div></div>}>
                    <ClientInfo clientId={clientId} />
                </Suspense>

                <Suspense fallback={<div className="bg-green-50 p-6 rounded-lg border border-green-200 mb-8 animate-pulse"><div className="h-8 bg-gray-200 rounded w-32"></div></div>}>
                    <TotalBalance clientId={clientId} />
                </Suspense>

                <Suspense fallback={<div className="mb-8"><div className="h-6 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div><div className="space-y-4">{[1, 2, 3].map(i => <div key={i} className="h-20 bg-gray-200 rounded animate-pulse"></div>)}</div></div>}>
                    <AccountsList clientId={clientId} />
                </Suspense>

                <CreateAccountForm clientId={clientId} />
            </div>
        </main>
    );
}
