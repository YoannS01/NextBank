'use client';

import { useState } from 'react';

export function TransferForm({ sourceAccountId, otherAccounts, onTransferSuccess }) {
    const [transferData, setTransferData] = useState({ destinationAccountId: '', amount: '' });
    const [transferError, setTransferError] = useState(null);
    const [transferring, setTransferring] = useState(false);

    const handleTransferInputChange = (e) => {
        const { name, value } = e.target;
        setTransferData(prev => ({ ...prev, [name]: value }));
    };

    const handleTransfer = async (e) => {
        e.preventDefault();

        if (!transferData.destinationAccountId) {
            setTransferError('Veuillez sélectionner un compte de destination');
            return;
        }

        if (!transferData.amount || parseFloat(transferData.amount) <= 0) {
            setTransferError('Veuillez entrer un montant valide');
            return;
        }

        try {
            setTransferring(true);
            setTransferError(null);

            const response = await fetch('/api/transactions/transfer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    amount: parseFloat(transferData.amount),
                    source_account_id: sourceAccountId,
                    account_id: transferData.destinationAccountId,
                    description: `Transfert vers ${otherAccounts.find(acc => acc.id === transferData.destinationAccountId)?.name || 'autre compte'}`,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Erreur lors du transfert');
            }

            setTransferData({ destinationAccountId: '', amount: '' });

            if (onTransferSuccess) {
                onTransferSuccess();
            }

            alert('Transfert effectué avec succès !');
        } catch (err) {
            setTransferError(err.message);
        } finally {
            setTransferring(false);
        }
    };

    if (otherAccounts.length === 0) {
        return null;
    }

    return (
        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200 mb-8">
            <h2 className="text-2xl font-bold mb-4">Effectuer un transfert</h2>

            {transferError && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {transferError}
                </div>
            )}

            <form onSubmit={handleTransfer} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Compte de destination *
                    </label>
                    <select
                        name="destinationAccountId"
                        value={transferData.destinationAccountId}
                        onChange={handleTransferInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        disabled={transferring}
                    >
                        <option value="">Sélectionner un compte</option>
                        {otherAccounts.map((acc) => (
                            <option key={acc.id} value={acc.id}>
                                {acc.name} ({acc.type}) - Solde: {acc.balance.toFixed(2)} €
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Montant du transfert (€) *
                    </label>
                    <input
                        type="number"
                        name="amount"
                        value={transferData.amount}
                        onChange={handleTransferInputChange}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        disabled={transferring}
                    />
                </div>

                <button
                    type="submit"
                    disabled={transferring}
                    className="w-full px-6 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
                >
                    {transferring ? 'Transfert en cours...' : 'Effectuer le transfert'}
                </button>
            </form>
        </div>
    );
}
