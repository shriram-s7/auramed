import { useEffect, useState } from 'react'
import api from '../../../services/api'

const EMPTY = { source: '', findings: '', assessment: '', plan: '', next_action: 'appointment', priority: 'routine' }
const fieldClass = 'mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-primary disabled:opacity-60'

// Clinician review for one visit (scan). Saved reviews are merged into the report sections
// (summary, findings, recommendations) by POST/PATCH /doctor/workflow/visits/{id}/review.
export default function ClinicalReviewPanel({ scanId, locked = false, onApplied }) {
  const [form, setForm] = useState(EMPTY)
  const [complete, setComplete] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let live = true
    api.get(`/doctor/workflow/visits/${scanId}`)
      .then(res => {
        if (!live) return
        setForm({ ...EMPTY, ...(res.data.review || {}) })
        setComplete(Boolean(res.data.review?.complete))
      })
      .catch(() => { if (live) setError('Clinical review is unavailable for this visit.') })
    return () => { live = false }
  }, [scanId])

  const set = (key, value) => { setForm(f => ({ ...f, [key]: value })); setNotice('') }

  async function save(done) {
    setBusy(true); setError(''); setNotice('')
    try {
      const { source, findings, assessment, plan, next_action, priority } = form
      const res = await api.patch(`/doctor/workflow/visits/${scanId}/review`, { source, findings, assessment, plan, next_action, priority, complete: done })
      setComplete(Boolean(res.data.review?.complete))
      setNotice(done ? 'Review completed and added to the report. You can now sign it.' : 'Review draft saved.')
      if (onApplied) await onApplied()
    } catch (e) {
      const detail = e?.response?.data?.detail
      setError(typeof detail === 'string' ? detail : 'Could not save the review. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const disabled = locked || busy
  return (
    <section className="rounded-xl border border-border bg-surface p-5" aria-label="Clinical review">
      <h2 className="text-sm font-bold text-primary">Clinician review {complete && <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">Complete</span>}</h2>
      <p className="mt-1 text-xs text-primary/60">Record what you reviewed, your assessment and the plan. Completing the review fills the report sections and is required before signing.</p>
      {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-800">{error}</p>}
      {notice && <p role="status" className="mt-3 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800">{notice}</p>}
      <div className="mt-4 grid gap-3">
        <label className="text-xs font-semibold">Source and date
          <input disabled={disabled} className={fieldClass} value={form.source} onChange={e => set('source', e.target.value)} placeholder="e.g. Examination today, or laboratory report dated..." />
        </label>
        <label className="text-xs font-semibold">Recorded findings
          <textarea disabled={disabled} rows={3} className={fieldClass} value={form.findings} onChange={e => set('findings', e.target.value)} />
        </label>
        <label className="text-xs font-semibold">Doctor assessment
          <textarea disabled={disabled} rows={3} className={fieldClass} value={form.assessment} onChange={e => set('assessment', e.target.value)} />
        </label>
        <label className="text-xs font-semibold">Next steps and instructions for the patient
          <textarea disabled={disabled} rows={3} className={fieldClass} value={form.plan} onChange={e => set('plan', e.target.value)} />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold">Next action
            <select disabled={disabled} className={fieldClass} value={form.next_action} onChange={e => set('next_action', e.target.value)}>
              <option value="appointment">Follow-up appointment</option>
              <option value="referral">Specialist referral</option>
              <option value="repeat">Further test / repeat assessment</option>
              <option value="recall">Planned recall</option>
              <option value="none">No immediate action</option>
            </select>
          </label>
          <label className="text-xs font-semibold">Priority
            <select disabled={disabled} className={fieldClass} value={form.priority} onChange={e => set('priority', e.target.value)}>
              <option value="routine">Routine</option>
              <option value="priority">Priority</option>
            </select>
          </label>
        </div>
      </div>
      {!locked && (
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" disabled={busy} onClick={() => save(false)} className="rounded-lg border border-border px-4 py-2 text-xs font-semibold text-primary disabled:opacity-50">Save draft</button>
          <button type="button" disabled={busy} onClick={() => save(true)} className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white disabled:opacity-50">Complete review</button>
        </div>
      )}
    </section>
  )
}
