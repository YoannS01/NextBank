'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Select() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [error, setError] = useState(null);

    // Je synchronise l'état avec les paramètres URL
    useEffect(() => {
        const urlSearch = searchParams.get('search');
        if (urlSearch !== searchTerm) {
            setSearchTerm(urlSearch || '');
        }
    }, [searchParams, searchTerm]);

    // J'effectue la recherche avec débounce
    useEffect(() => {
        const searchClients = async () => {
            if (searchTerm.trim().length === 0) {
                setResults([]);
                setError(null);
                setShowResults(false);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const response = await fetch(`/api/clients?search=${encodeURIComponent(searchTerm)}`);

                if (!response.ok) {
                    throw new Error('Erreur lors de la recherche');
                }

                const data = await response.json();
                setResults(data || []);
                setShowResults(true);
            } catch (err) {
                setError(err.message);
                setResults([]);
                setShowResults(true);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(searchClients, 300);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        // Mettre à jour l'URL
        if (value.trim()) {
            router.push(`/?search=${encodeURIComponent(value)}`);
        } else {
            router.push('/');
        }
    };

    const handleClientClick = (clientId) => {
        router.push(`/clients/${clientId}`);
    };

    const handleClear = () => {
        setSearchTerm('');
        setResults([]);
        setError(null);
        setShowResults(false);
        router.push('/');
    };

    const isSearching = searchTerm.trim().length > 0;

    return (
        <div className="relative w-full max-w-md">
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Recherche client (nom ou prénom)"
                    value={searchTerm}
                    onChange={handleInputChange}
                    onFocus={() => isSearching && setShowResults(true)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Rechercher un client"
                />
                {searchTerm && (
                    <button
                        onClick={handleClear}
                        className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg text-sm font-medium transition-colors"
                        aria-label="Effacer la recherche"
                    >
                        Effacer
                    </button>
                )}
            </div>

            {showResults && isSearching && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    {loading && (
                        <div className="p-4 text-gray-500 text-center">
                            ⏳ Chargement...
                        </div>
                    )}

                    {error && (
                        <div className="p-4 text-red-600 text-center">
                            ❌ {error}
                        </div>
                    )}

                    {!loading && !error && results.length === 0 && (
                        <div className="p-4 text-gray-500 text-center">
                            😞 Aucun client trouvé pour "{searchTerm}"
                        </div>
                    )}

                    {!loading && !error && results.length > 0 && (
                        <ul className="max-h-60 overflow-y-auto">
                            {results.map((client) => (
                                <li key={client.id}>
                                    <button
                                        onClick={() => handleClientClick(client.id)}
                                        className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors focus:outline-none focus:bg-blue-50"
                                    >
                                        <div className="font-medium text-gray-900">
                                            {client.first_name} {client.last_name}
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            ID: {client.id}
                                        </div>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
}