import { useState } from 'react'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import ScriptureRef from '../../../components/ui/ScriptureRef'
import Select from '../../../components/ui/Select'
import { parseReference } from '../submissionRules'

/**
 * Scripture insertion tool (SCR-WRT-03).
 *
 * States: idle, valid reference, invalid reference, multi-chapter range,
 * book outside the index (which is how the design's "apocrypha disabled" state
 * is reached — those books aren't in the index, so they can't be referenced).
 *
 * Validation runs against the same book list and chapter counts the public
 * Scripture index uses, so this tool can't accept a reference that the index
 * would then fail to show.
 */
export default function ScriptureTool({ refs, onChange }) {
  const [input, setInput] = useState('')
  const [translation, setTranslation] = useState('ESV')
  const [result, setResult] = useState(null)

  function validate(value) {
    setInput(value)
    setResult(value.trim() ? parseReference(value) : null)
  }

  function add() {
    if (!result?.ok) return
    // Same passage twice adds nothing — the index would show one entry either way.
    if (refs.some((ref) => ref.reference === result.ref.reference)) {
      setInput('')
      setResult(null)
      return
    }
    onChange([...refs, { ...result.ref, translation }])
    setInput('')
    setResult(null)
  }

  return (
    <section>
      <h2 className="mb-1 font-sans text-ui-md text-ink">Scripture references</h2>
      <p className="mb-4 font-sans text-ui-sm text-ink-secondary">
        Linked references put this piece into the public Scripture index.
      </p>

      {refs.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-3">
          {refs.map((ref) => (
            <li key={ref.reference} className="flex items-center gap-2">
              <ScriptureRef reference={ref.reference} translation={ref.translation} />
              <button
                type="button"
                onClick={() => onChange(refs.filter((entry) => entry.reference !== ref.reference))}
                aria-label={`Remove ${ref.reference}`}
                className="font-sans text-ui-sm text-ink-secondary hover:text-danger"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap items-end gap-3">
        <Input
          label="Add a reference"
          placeholder="Psalm 42:11"
          value={input}
          onChange={(event) => validate(event.target.value)}
          error={result && !result.ok ? result.message : undefined}
          className="w-[16rem]"
        />
        <Select
          label="Translation"
          options={['ESV', 'NIV', 'KJV', 'NLT']}
          value={translation}
          onChange={(event) => setTranslation(event.target.value)}
          className="w-[8rem]"
        />
        <Button size="sm" onClick={add} disabled={!result?.ok}>
          Link reference
        </Button>
      </div>

      {result?.ok && (
        <p className="mt-3 flex flex-wrap items-center gap-3 font-sans text-ui-sm text-success">
          <span>Valid —</span>
          <ScriptureRef reference={result.ref.reference} translation={translation} />
          {result.note && <span className="text-ink-secondary">{result.note}</span>}
        </p>
      )}
    </section>
  )
}
