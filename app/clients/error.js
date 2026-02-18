'use client';

import Link from 'next/link';

export default function ClientError({ error, reset }) {
    return (
        <main className="p-8">
            <div>
                <h1 className="text-2xl font-bold mb-4">Erreur</h1>
                <p className="text-red-600 mb-4">
                    {error?.message || 'Une erreur est survenue lors du chargement du client'}
                </p>
                <div className="space-x-4">
                    <button
                        onClick={reset}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Réessayer
                    </button>
                    <Link href="/" className="text-blue-600 hover:underline">
                        Retour à l'accueil
                    </Link>
                </div>
            </div>
        </main>
    );
}
