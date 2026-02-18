// Skeleton pour le détail d'un client
export function ClientDetailSkeleton() {
    return (
        <div className="p-8 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-24 mb-6"></div>

            <div className="h-10 bg-gray-200 rounded w-48 mb-4"></div>

            <div className="bg-gray-100 p-4 rounded-lg mb-8">
                <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg border border-green-200 mb-8">
                <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-48"></div>
            </div>

            <div className="mb-8">
                <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                <div className="space-y-4">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="border-2 border-gray-300 rounded-lg p-4">
                            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                <div className="space-y-4">
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                </div>
            </div>
        </div>
    );
}

// Skeleton pour le détail d'un compte
export function AccountDetailSkeleton() {
    return (
        <div className="p-8 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-24 mb-6"></div>

            <div className="h-10 bg-gray-200 rounded w-48 mb-4"></div>

            <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-8 bg-gray-200 rounded w-32"></div>
                </div>
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-8 bg-gray-200 rounded w-32"></div>
                </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200 mb-8">
                <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                <div className="space-y-4">
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                    <div className="h-10 bg-gray-200 rounded w-full"></div>
                </div>
            </div>

            <div>
                <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <tbody>
                            {[1, 2, 3, 4, 5].map((item) => (
                                <tr key={item}>
                                    <td className="p-2"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
                                    <td className="p-2"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                                    <td className="p-2"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                                    <td className="p-2"><div className="h-4 bg-gray-200 rounded w-20 ml-auto"></div></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// Skeleton pour la liste des résultats de recherche et de About
export function SearchResultsSkeleton() {
    return (
        <div className="space-y-2 animate-pulse">
            {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="p-3 bg-gray-100 rounded">
                    <div className="h-4 bg-gray-200 rounded w-32 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
            ))}
        </div>
    );
}
