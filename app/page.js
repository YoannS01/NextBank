import Select from './components/Select';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="w-full max-w-3xl px-6">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-bold text-slate-900 tracking-tight">
            Next Bank
          </h1>
          <p className="text-slate-500 mt-2">
            Gestion bancaire sécurisée et moderne
          </p>
        </div>

        {/* Card */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <h2 className="text-2xl font-semibold text-slate-800 mb-6">
            Rechercher un client
          </h2>

          <Select />

          <div className="mt-6 text-sm text-slate-400">
            Accès réservé au personnel autorisé
          </div>
        </div>

      </div>
    </main>
  );
}
