import Link from 'next/link';
import { Suspense } from 'react';
import { AccountDetailInfo, OtherAccountsList } from '@/app/components/AccountDetail';
import { TransactionsList } from '@/app/components/TransactionsList';
import { TransferForm } from '@/app/components/TransferForm';
import { AccountDetailSkeleton } from '@/app/components/Skeletons';

export const metadata = {
    title: 'Détail Compte',
};

async function OtherAccountsWrapper({ clientId, currentAccountId }) {
    const otherAccounts = await OtherAccountsList({ clientId, currentAccountId, returnData: true });

    if (otherAccounts.length === 0) {
        return null;
    }

    return <TransferForm sourceAccountId={currentAccountId} otherAccounts={otherAccounts} />;
}

export default async function AccountDetail({ params }) {
    const { id: accountId } = await params;

    // Récupérer l'ID du client depuis le compte
    const accountResponse = await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/accounts/${accountId}`,
        { cache: 'no-store' }
    );

    if (!accountResponse.ok) {
        throw new Error('Compte non trouvé');
    }

    const account = await accountResponse.json();
    const clientId = account.client_id;

    return (
        <main className="p-8">
            <Link href={`/clients/${clientId}`} className="text-blue-600 hover:underline mb-4 inline-block">
                ← Retour au client
            </Link>

            <div className="mt-6">
                <Suspense fallback={<div className="h-10 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div>}>
                    <AccountDetailInfo accountId={accountId} />
                </Suspense>

                <Suspense fallback={<div className="bg-purple-50 p-6 rounded-lg border border-purple-200 mb-8 animate-pulse"><div className="h-4 bg-gray-200 rounded"></div></div>}>
                    <OtherAccountsWrapper clientId={clientId} currentAccountId={accountId} />
                </Suspense>

                <Suspense fallback={<div><div className="h-6 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div><div className="space-y-2">{[1, 2, 3, 4, 5].map(i => <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>)}</div></div>}>
                    <TransactionsList accountId={accountId} />
                </Suspense>
            </div>
        </main>
    );
}
