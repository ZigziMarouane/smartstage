import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import Add from './components/Add';
import Update from './components/Update';
import { getStages, getStageById } from './services/stageService';

export default function App() {
    const [stages, setStages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [recherche, setRecherche] = useState('');
    const [ville, setVille] = useState('');
    const [stageSelectionne, setStageSelectionne] = useState(null);
    const [afficherAjout, setAfficherAjout] = useState(false);
    const [stageEnModification, setStageEnModification] = useState(null);

    useEffect(() => {
        async function chargerStages() {
            try {
                setStages(await getStages());
            } catch {
                setErreur('Impossible de charger les offres.');
            } finally {
                setLoading(false);
            }
        }
        chargerStages();
    }, []);

    async function consulterDetails(id) {
        const stage = await getStageById(id);
        setStageSelectionne(stage);
    }

    const reinitialise = () => {
        setRecherche('');
        setVille('');
    };

    const stagesFiltres = stages.filter((stage) => {
        const texte = recherche.toLowerCase();
        const correspondRecherche = stage.titre.toLowerCase().includes(texte);
        const correspondVille = ville === '' || stage.ville === ville;
        return correspondRecherche && correspondVille;
    });

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100">
            <Header />

            {stageEnModification ? (
                <>
                    <div className="mx-auto max-w-7xl px-6 pt-6 sm:px-8">
                        <button
                            className="rounded-xl border border-neutral-700 px-5 py-2.5 font-medium text-neutral-200 transition hover:border-orange-500 hover:text-orange-300"
                            onClick={() => setStageEnModification(null)}
                        >
                            ← Retour aux offres
                        </button>
                    </div>
                    <Update stage={stageEnModification} />
                </>
            ) : afficherAjout ? (
                <>
                    <div className="mx-auto max-w-7xl px-6 pt-6 sm:px-8">
                        <button
                            className="rounded-xl border border-neutral-700 px-5 py-2.5 font-medium text-neutral-200 transition hover:border-orange-500 hover:text-orange-300"
                            onClick={() => setAfficherAjout(false)}
                        >
                            ← Retour aux offres
                        </button>
                    </div>
                    <Add />
                </>
            ) : (
                <main className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Offres de stage
                        </h2>
                        <button
                            className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-neutral-950 transition hover:bg-orange-400"
                            onClick={() => setAfficherAjout(true)}
                        >
                            Ajouter une offre
                        </button>
                    </div>

                    <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/80 p-4 shadow-xl shadow-black/20 sm:flex-row">
                        <input
                            value={recherche}
                            onChange={(e) => setRecherche(e.target.value)}
                            placeholder="Rechercher par titre"
                            className="min-w-0 flex-1 rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-neutral-100 placeholder:text-neutral-500 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                        />
                        <select
                            className="rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-neutral-100 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                            value={ville}
                            onChange={(e) => setVille(e.target.value)}
                        >
                            <option value="">Toutes les villes</option>
                            <option value="Casablanca">Casablanca</option>
                            <option value="Rabat">Rabat</option>
                            <option value="Béni Mellal">Béni Mellal</option>
                        </select>
                        <button
                            className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-neutral-950 transition hover:bg-orange-400"
                            onClick={reinitialise}
                        >
                            Reinitialiser
                        </button>
                    </div>

                    {loading && <p className="rounded-xl border border-neutral-800 bg-neutral-900 px-5 py-4 text-neutral-300">Chargement des offres...</p>}
                    {erreur && <p className="rounded-xl border border-red-900/70 bg-red-950/40 px-5 py-4 text-red-300">{erreur}</p>}

                    {!loading && !erreur && (
                        <>
                            <p className="mb-5 text-sm font-medium text-neutral-400">
                                {stagesFiltres.length} offre(s) trouvée(s)
                            </p>
                            {stagesFiltres.length === 0 && (
                                <p className="rounded-2xl border border-dashed border-neutral-700 bg-neutral-900/50 px-6 py-12 text-center text-neutral-400">
                                    Aucune offre trouvée.
                                </p>
                            )}
                            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {stagesFiltres.map((stage) => (
                                    <StageCard
                                        key={stage.id}
                                        stage={stage}
                                        consulterDetails={consulterDetails}
                                        onModifier={setStageEnModification}
                                    />
                                ))}
                            </section>
                        </>
                    )}

                    {stageSelectionne && (
                        <aside className="mt-8 rounded-2xl border border-orange-500/30 bg-neutral-900 p-6 shadow-2xl shadow-black/30">
                            <h3 className="mb-3 text-xl font-bold text-orange-400">{stageSelectionne.titre}</h3>
                            <p className="mb-6 leading-relaxed text-neutral-300">{stageSelectionne.description}</p>
                            <button
                                className="rounded-xl border border-neutral-700 px-5 py-2.5 font-medium text-neutral-200 transition hover:border-orange-500 hover:text-orange-300"
                                onClick={() => setStageSelectionne(null)}
                            >
                                Fermer
                            </button>
                        </aside>
                    )}
                </main>
            )}
        </div>
    );
}