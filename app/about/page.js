const Page = () => {
    return (
        <main className="p-8 max-w-5xl mx-auto prose prose-sm">
            <h1 className="text-4xl font-bold text-slate-700 tracking-tight mb-8">
                🎯 Projet Next Starter ECV 2026
            </h1>
            <i className="text-slate-600 space-y-2">*Résumé créé avec IA</i>

            <h2 className="text-3xl font-bold text-slate-700 tracking-tight mt-8 mb-4">
                📋 Exercices
            </h2>

            <h3 className="text-2xl font-bold text-slate-600 mt-6 mb-3">
                ✅ 1. App Router Next.js 16
            </h3>
            <ul className="text-slate-600 space-y-2">
                <li>Utilisation complète du <strong>App Router</strong> (pas de Pages Router)</li>
                <li>Structures d'URLs via route segments: <code className="bg-slate-100 px-2 py-1 rounded">app/clients/[id]/</code>, <code className="bg-slate-100 px-2 py-1 rounded">app/accounts/[id]/</code></li>
                <li>Fichiers spéciaux pour gestion d'état: <code className="bg-slate-100 px-2 py-1 rounded">loading.js</code>, <code className="bg-slate-100 px-2 py-1 rounded">error.js</code></li>
            </ul>

            <h3 className="text-2xl font-bold text-slate-600 mt-6 mb-3">
                ✅ 2. Server Components vs Client Components
            </h3>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">Server Components (Par défaut):</h4>
            <ul className="text-slate-600 space-y-1">
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/page.js</code> - Page d'accueil</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/clients/[id]/page.js</code> - Détail client (<strong>async server component</strong>)</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/accounts/[id]/page.js</code> - Détail compte (<strong>async server component</strong>)</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/components/ClientInfo.js</code> - Affichage infos client</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/components/AccountsList.js</code> - Liste et solde total des comptes</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/components/AccountDetail.js</code> - Détails du compte</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/components/TransactionsList.js</code> - Historique des transactions</li>
            </ul>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">Client Components (<code className="bg-slate-100 px-2 py-1 rounded">'use client'</code>):</h4>
            <ul className="text-slate-600 space-y-1">
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/components/Select.js</code> - Recherche interactive avec URL persistante</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/components/CreateAccountForm.js</code> - Création de compte</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/components/TransferForm.js</code> - Formulaire de transfert</li>
            </ul>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">Motivations:</h4>
            <ul className="text-slate-600 space-y-1">
                <li>Les page layouts restent server-side pour performance HTTP</li>
                <li>Seules les interactions utilisateur sont client-side</li>
                <li>Meilleure utilisation du caching et de la sécurité</li>
            </ul>

            <h3 className="text-2xl font-bold text-slate-600 mt-6 mb-3">
                ✅ 3. Code Découpé & Réutilisable
            </h3>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">Composants réutilisables créés:</h4>
            <ul className="text-slate-600 space-y-1">
                <li><code className="bg-slate-100 px-2 py-1 rounded">ClientInfo.js</code> - Affiche les infos de base d'un client</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">AccountsList.js</code> - Affiche la liste et le solde total</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">AccountDetail.js</code> - Détails du compte et autres comptes du client</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">TransactionsList.js</code> - Historique formaté</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">CreateAccountForm.js</code> - Formulaire d'ajout de compte (réutilisable)</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">TransferForm.js</code> - Formulaire de transfert (réutilisable)</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">Skeletons.js</code> - Composants de chargement réutilisables</li>
            </ul>

            <h3 className="text-2xl font-bold text-slate-600 mt-6 mb-3">
                ✅ 4. Routes Handlers Existantes
            </h3>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">Utilisation des routes API existantes:</h4>
            <ul className="text-slate-600 space-y-1">
                <li><code className="bg-slate-100 px-2 py-1 rounded">/api/clients</code> - GET (recherche) et POST</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">/api/clients/[id]</code> - GET, PUT, DELETE</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">/api/accounts</code> - GET et POST</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">/api/accounts/[id]</code> - GET, PUT, DELETE</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">/api/transactions</code> - GET</li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">/api/transactions/transfer</code> - POST</li>
            </ul>
            <p className="text-slate-600 mt-3">✅ <strong>Aucun nouveau handler créé - Utilisation des routes existantes uniquement</strong></p>

            <h3 className="text-2xl font-bold text-slate-600 mt-6 mb-3">
                ✅ 5. Gestion des États
            </h3>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">📌 État de Chargement</h4>

            <h5 className="text-lg font-semibold text-slate-600 mt-3 mb-2">Au niveau de la page:</h5>
            <ul className="text-slate-600 space-y-1">
                <li>Fichiers <code className="bg-slate-100 px-2 py-1 rounded">loading.js</code> avec Suspense fallbacks</li>
                <li>Skeleton components pour UX progressive</li>
                <li>Fetch côté server déclaratif</li>
            </ul>

            <h5 className="text-lg font-semibold text-slate-600 mt-3 mb-2">Au niveau des composants:</h5>
            <ul className="text-slate-600 space-y-1">
                <li>États <code className="bg-slate-100 px-2 py-1 rounded">loading</code>, <code className="bg-slate-100 px-2 py-1 rounded">creating</code>, <code className="bg-slate-100 px-2 py-1 rounded">transferring</code> pour actions client</li>
                <li>Désactivation des formulaires pendant les requêtes</li>
            </ul>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">❌ Gestion des Erreurs</h4>

            <h5 className="text-lg font-semibold text-slate-600 mt-3 mb-2">Au niveau de la page:</h5>
            <ul className="text-slate-600 space-y-1">
                <li>Fichiers <code className="bg-slate-100 px-2 py-1 rounded">error.js</code> avec Error Boundaries</li>
                <li>Messages d'erreur utilisateur-friendly</li>
                <li>Bouton "Réessayer" (reset)</li>
            </ul>

            <h5 className="text-lg font-semibold text-slate-600 mt-3 mb-2">Au niveau des composants:</h5>
            <ul className="text-slate-600 space-y-1">
                <li>Try-catch pour requêtes asynchrones</li>
                <li>Affichage des erreurs form</li>
                <li>Gestion des réponses non-OK</li>
            </ul>

            <h5 className="text-lg font-semibold text-slate-600 mt-3 mb-2">Fichiers créés:</h5>
            <ul className="text-slate-600 space-y-1">
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/clients/error.js</code></li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/clients/[id]/error.js</code></li>
                <li><code className="bg-slate-100 px-2 py-1 rounded">app/accounts/[id]/error.js</code></li>
            </ul>

            <h4 className="text-xl font-bold text-slate-600 mt-4 mb-2">🎯 États Vides / Pas de données</h4>

            <h5 className="text-lg font-semibold text-slate-600 mt-3 mb-2">Gestion partout:</h5>
            <ul className="text-slate-600 space-y-1">
                <li>Comptes bancaires → "Aucun compte pour ce client"</li>
                <li>Transactions → "Aucune transaction"</li>
                <li>Résultats recherche → "Aucun client trouvé"</li>
                <li>Transfert → Formulaire caché si &lt; 2 comptes</li>
            </ul>

            <h3 className="text-2xl font-bold text-slate-600 mt-6 mb-3">
                ✅ 6. Structure Finale
            </h3>
            <div className="bg-slate-100 p-4 rounded mt-3 overflow-auto text-sm text-slate-700">
                <pre>{`app/
├── components/
│   ├── Header.js
│   ├── Footer.js
│   ├── Select.js                 ← Client (recherche)
│   ├── CreateAccountForm.js      ← Client (création)
│   ├── TransferForm.js           ← Client (transfert)
│   ├── ClientInfo.js             ← Server (infos)
│   ├── AccountsList.js           ← Server (liste)
│   ├── AccountDetail.js          ← Server (détails)
│   ├── TransactionsList.js       ← Server (transactions)
│   └── Skeletons.js              ← Composants de loading
├── clients/
│   ├── layout.js
│   ├── error.js                  ← Error Boundary
│   └── [id]/
│       ├── page.js               ← Server component async
│       ├── error.js              ← Error Boundary
│       └── loading.js            ← Suspense fallback
├── about/
│       ├── page.js               ← Server component async
│       ├── error.js              ← Error Boundary
│       └── loading.js            ← Suspense fallback
├── accounts/
│   └── [id]/
│       ├── page.js               ← Server component async
│       ├── error.js              ← Error Boundary
│       └── loading.js            ← Suspense fallback
├── page.js                        ← Home
└── layout.js                      ← Root layout`}</pre>
            </div>

            <h3 className="text-2xl font-bold text-slate-600 mt-6 mb-3">
                ✅ 7. Points Clés des Optimisations
            </h3>
            <div className="overflow-x-auto mt-4">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-slate-200">
                            <th className="border border-slate-300 p-2 text-left font-semibold">Aspect</th>
                            <th className="border border-slate-300 p-2 text-left font-semibold">Avant</th>
                            <th className="border border-slate-300 p-2 text-left font-semibold">Après</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-600">
                        <tr>
                            <td className="border border-slate-300 p-2"><strong>Components</strong></td>
                            <td className="border border-slate-300 p-2">Tous 'use client'</td>
                            <td className="border border-slate-300 p-2">70% Server, 30% Client</td>
                        </tr>
                        <tr className="bg-slate-50">
                            <td className="border border-slate-300 p-2"><strong>Data Fetching</strong></td>
                            <td className="border border-slate-300 p-2">Client-side avec useState</td>
                            <td className="border border-slate-300 p-2">Server-side async/await</td>
                        </tr>
                        <tr>
                            <td className="border border-slate-300 p-2"><strong>Chargement</strong></td>
                            <td className="border border-slate-300 p-2">Manual spinner</td>
                            <td className="border border-slate-300 p-2">Suspense + Skeletons</td>
                        </tr>
                        <tr className="bg-slate-50">
                            <td className="border border-slate-300 p-2"><strong>Erreurs</strong></td>
                            <td className="border border-slate-300 p-2">Try-catch dans composants</td>
                            <td className="border border-slate-300 p-2">Error.js boundaries</td>
                        </tr>
                        <tr>
                            <td className="border border-slate-300 p-2"><strong>États vides</strong></td>
                            <td className="border border-slate-300 p-2">Parfois ignorés</td>
                            <td className="border border-slate-300 p-2">Couverture complète</td>
                        </tr>
                        <tr className="bg-slate-50">
                            <td className="border border-slate-300 p-2"><strong>Code</strong></td>
                            <td className="border border-slate-300 p-2">Monolithique</td>
                            <td className="border border-slate-300 p-2">Découpage réutilisable</td>
                        </tr>
                        <tr>
                            <td className="border border-slate-300 p-2"><strong>Routes API</strong></td>
                            <td className="border border-slate-300 p-2">Nouvelles créées</td>
                            <td className="border border-slate-300 p-2">100% existantes réutilisées</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2 className="text-3xl font-bold text-slate-700 tracking-tight mt-8 mb-4">
                🚀 Objectifs
            </h2>
            <ul className="text-slate-600 space-y-2">
                <li>✅ <strong>Performance:</strong> Server-side rendering, meilleur caching</li>
                <li>✅ <strong>Sécurité:</strong> Clés privées Supabase côté server uniquement</li>
                <li>✅ <strong>DX:</strong> Code plus lisible et maintenable</li>
                <li>✅ <strong>UX:</strong> Chargements progressifs avec skeletons</li>
                <li>✅ <strong>SEO:</strong> Rendu côté serveur pour les pages publiques</li>
            </ul>
        </main>
    );
}

export default Page;