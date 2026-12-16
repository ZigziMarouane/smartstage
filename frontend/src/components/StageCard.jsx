import { deleteStage } from "../services/stageService";

export default function StageCard({ stage, consulterDetails, onModifier }) {
    return (
        <div  onClick={() => consulterDetails(stage.id)} className="rounded-lg border border-orange-500/30 bg-black p-5 shadow-lg shadow-orange-500/10">
           <h3 className="mb-3 border-l-4 border-orange-500 pl-3 text-xl font-bold text-white">
            {stage.titre}
           </h3>
           <p className="mb-2 text-gray-300">
            {stage.entreprise} — {stage.ville}
           </p>
           <p className="mb-2 text-orange-400">{stage.domaine}</p>
           <p className="mb-4 text-gray-400">Durée : {stage.duree}</p>
           <button className="rounded-md bg-orange-500 px-4 py-2 font-semibold text-black transition-colors duration-200 hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-black" onClick={() => consulterDetails(stage.id)}>
            détails
           </button>
           <button className="ml-3 rounded-md bg-blue-500 px-4 py-2 font-semibold text-black transition-colors duration-200 hover:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-black" onClick={(event) => { event.stopPropagation(); onModifier(stage); }}>
            Modifier
           </button>
           <button className="ml-3 rounded-md bg-red-500 px-4 py-2 font-semibold text-black transition-colors duration-200 hover:bg-red-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-black" onClick={(event) => { event.stopPropagation(); deleteStage(stage.id); }}>
            Supprimer
           </button>
        </div>
    );
}