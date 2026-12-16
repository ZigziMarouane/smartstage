import { useState } from 'react'
import { updateStage } from '../services/stageService'

const fields = [
  ['titre', 'Titre'],
  ['entreprise', 'Entreprise'],
  ['ville', 'Ville'],
  ['domaine', 'Domaine'],
  ['duree', 'Durée'],
]

export default function Update({ stage }) {
  const [form, setForm] = useState({
    titre: stage.titre ?? '',
    entreprise: stage.entreprise ?? '',
    ville: stage.ville ?? '',
    domaine: stage.domaine ?? '',
    duree: stage.duree ?? '',
    description: stage.description ?? '',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await updateStage(stage.id, form)
    } catch (submitError) {
      setError(submitError.message || "Erreur lors de la modification de l'offre.")
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white placeholder-zinc-500 outline-none focus:border-orange-500'

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-12 text-white">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl sm:p-8"
      >
        <h1 className="text-2xl font-bold">Modifier l'offre de stage</h1>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(([name, label]) => (
            <label key={name} className="space-y-2 text-sm font-medium">
              {label}
              <input
                className={inputClass}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required
              />
            </label>
          ))}
        </div>

        <label className="block space-y-2 text-sm font-medium">
          Description
          <textarea
            className={`${inputClass} min-h-36 resize-y`}
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Enregistrement...' : 'Enregistrer les modifications'}
        </button>

        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      </form>
    </main>
  )
}
