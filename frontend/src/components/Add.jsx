import { useState } from 'react'
import { addStage } from '../services/stageService.js'

const initialForm = {
  titre: '',
  entreprise: '',
  ville: '',
  domaine: '',
  duree: '',
  description: '',
}

const fields = [
  ['titre', 'Titre'],
  ['entreprise', 'Entreprise'],
  ['ville', 'Ville'],
  ['domaine', 'Domaine'],
  ['duree', 'Durée'],
]

export default function Ajout() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)

    try {
      await addStage(form)
      setForm(initialForm)
      setMessage('Offre ajoutée avec succès.')
    } catch (error) {
      setMessage(error.message || "Erreur lors de l'ajout de l'offre.")
    } finally {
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
        <h1 className="text-2xl font-bold">Ajouter une offre de stage</h1>

        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(([name, label]) => (
            <label key={name} className="space-y-2 text-sm font-medium">
              {label}
              <input
                className={inputClass}
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={label}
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
            placeholder="Décrivez l’offre de stage"
            required
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-black transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Ajout en cours…' : 'Ajouter l’offre'}
        </button>

        {message && <p role="status" className="text-sm text-orange-300">{message}</p>}
      </form>
    </main>
  )
}