import Link from 'next/link';
import database from '@/services/database';

export async function AccountsList({ clientId }) {
    const { data: accounts } = await database
        .from('accounts')
        .select()
        .eq('client_id', clientId);

    if (!accounts || accounts.length === 0) {
        return (
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Comptes bancaires</h2>
                <p className="text-gray-600 bg-gray-50 p-4 rounded">
                    Aucun compte bancaire pour ce client
                </p>
            </div>
        );
    }

    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Comptes bancaires</h2>
            <div className="grid gap-4">
                {accounts.map((account) => (
                    <Link
                        key={account.id}
                        href={`/accounts/${account.id}`}
                        className="text-left border-2 border-gray-300 rounded-lg p-4 hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">
                                    {account.name}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Type: <span className="font-medium">{account.type}</span>
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-bold text-green-600">
                                    {(account.balance || 0).toFixed(2)} €
                                </p>
                                <p className="text-xs text-gray-500">ID: {account.id}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export async function TotalBalance({ clientId }) {
    const { data: accounts } = await database
        .from('accounts')
        .select('balance')
        .eq('client_id', clientId);

    const totalBalance = (accounts || []).reduce((total, account) => total + (account.balance || 0), 0);

    return (
        <div className="bg-green-50 p-6 rounded-lg border border-green-200 mb-8">
            <p className="text-gray-600 text-sm mb-2">Argent total disponible</p>
            <p className="text-4xl font-bold text-green-600">
                {totalBalance.toFixed(2)} €
            </p>
            <p className="text-gray-600 text-sm mt-2">
                ({accounts?.length || 0} compte{(accounts?.length || 0) > 1 ? 's' : ''})
            </p>
        </div>
    );
}
