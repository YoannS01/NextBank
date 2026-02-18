import database from '@/services/database';

export async function ClientInfo({ clientId }) {
    const { data: client } = await database
        .from('clients')
        .select()
        .eq('id', clientId)
        .single();

    if (!client) {
        throw new Error('Client non trouvé');
    }

    return (
        <div className="bg-gray-100 p-4 rounded-lg mb-8">
            <p className="mb-2"><strong>ID Client:</strong> {client.id}</p>
            <p className="mb-2"><strong>Prénom:</strong> {client.first_name}</p>
            <p className="mb-2"><strong>Nom:</strong> {client.last_name}</p>
        </div>
    );
}
