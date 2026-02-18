import database from '@/services/database';

export async function AccountDetailInfo({ accountId }) {
    const { data: account } = await database
        .from('accounts')
        .select()
        .eq('id', accountId)
        .single();

    if (!account) {
        throw new Error('Compte non trouvé');
    }

    return (
        <>
            <h1 className="text-3xl font-bold mb-4">{account.name}</h1>

            <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <p className="text-gray-600 text-sm mb-1">Type de compte</p>
                    <p className="text-2xl font-bold text-blue-600">{account.type}</p>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <p className="text-gray-600 text-sm mb-1">Solde</p>
                    <p className="text-2xl font-bold text-green-600">
                        {account.balance ? account.balance.toFixed(2) : '0.00'} €
                    </p>
                </div>
            </div>
        </>
    );
}

export async function OtherAccountsList({ clientId, currentAccountId, returnData = false }) {
    const { data: accounts } = await database
        .from('accounts')
        .select()
        .eq('client_id', clientId);

    const otherAccounts = (accounts || []).filter(acc => acc.id !== currentAccountId);

    if (returnData) {
        return otherAccounts;
    }

    return otherAccounts;
}
