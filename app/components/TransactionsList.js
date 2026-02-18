import database from '@/services/database';

export async function TransactionsList({ accountId }) {
    const { data: transactions } = await database
        .from('transactions')
        .select()
        .or(`account_id.eq.${accountId},source_account_id.eq.${accountId}`);

    if (!transactions || transactions.length === 0) {
        return (
            <div>
                <h2 className="text-2xl font-bold mb-4">Historique des transactions</h2>
                <p className="text-gray-600">Aucune transaction pour ce compte</p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Historique des transactions</h2>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
                            <th className="border border-gray-300 px-4 py-2 text-right">Montant</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((transaction) => (
                            <tr key={transaction.id} className="hover:bg-gray-50">
                                <td className="border border-gray-300 px-4 py-2 text-sm">
                                    {new Date(transaction.created_at).toLocaleDateString('fr-FR')}
                                </td>
                                <td className="border border-gray-300 px-4 py-2 text-sm">
                                    {transaction.description}
                                </td>
                                <td className="border border-gray-300 px-4 py-2 text-sm">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${transaction.type === 'deposit'
                                            ? 'bg-green-100 text-green-800'
                                            : transaction.type === 'withdrawal'
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-blue-100 text-blue-800'
                                        }`}>
                                        {transaction.type === 'deposit' ? 'Dépôt'
                                            : transaction.type === 'withdrawal' ? 'Retrait'
                                                : 'Transfert'}
                                    </span>
                                </td>
                                <td className={`border border-gray-300 px-4 py-2 text-sm text-right font-medium ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {transaction.amount > 0 ? '+' : ''}{transaction.amount.toFixed(2)} €
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
