'use client';

import { useState } from 'react';

export function CreateAccountForm({ clientId, onAccountCreated }) {
    const [formData, setFormData] = useState({ name: '', type: 'checking' });
    const [formError, setFormError] = useState(null);
    const [creating, setCreating] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            setFormError('Le nom du compte est requis');
            return;
        }

        try {
            setCreating(true);
            setFormError(null);

            const response = await fetch('/api/accounts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    type: formData.type,
                    client_id: clientId,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Erreur lors de la création du compte');
            }

            const newAccount = await response.json();
            setFormData({ name: '', type: 'checking' });

            if (onAccountCreated) {
                onAccountCreated(newAccount);
            }

            alert('Compte créé avec succès !');
        } catch (err) {
            setFormError(err.message);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h2 className="text-2xl font-bold mb-4">Créer un nouveau compte</h2>

            {formError && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {formError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nom du compte *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ex: Compte courant, Épargne..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        disabled={creating}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Type de compte
                    </label>
                    <select
                        name="type"
                        value={formData.type}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        disabled={creating}
                    >
                        <option value="checking">Compte courant</option>
                        <option value="savings">Compte d'épargne</option>
                        <option value="investment">Compte d'investissement</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={creating}
                    className="w-full px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
                >
                    {creating ? 'Création en cours...' : 'Créer le compte'}
                </button>
            </form>
        </div>
    );
}
