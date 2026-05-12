import { Label } from '@/components/ui/label'

const FIELDS = [
  {
    key:         'essenceOfIdea',
    label:       'Essence of idea *',
    hint:        'Describe your innovation in clear, non-technical language.',
    maxWords:    1000,
    rows:        7,
  },
  {
    key:         'problemStatement',
    label:       'Problem statement *',
    hint:        'What health problem does this address? What is the current gap?',
    maxWords:    500,
    rows:        5,
  },
  {
    key:         'objectives',
    label:       'Objectives *',
    hint:        'List the specific, measurable objectives of the project.',
    maxWords:    300,
    rows:        4,
  },
  {
    key:         'innovation',
    label:       'Innovativeness *',
    hint:        'How is this solution novel compared to existing approaches?',
    maxWords:    400,
    rows:        5,
  },
  {
    key:         'targetBeneficiaries',
    label:       'Target beneficiaries *',
    hint:        'Who will benefit and how many people will be reached?',
    maxWords:    300,
    rows:        4,
  },
  {
    key:         'expectedOutcomes',
    label:       'Expected outcomes *',
    hint:        'What measurable results will be achieved within the grant period?',
    maxWords:    400,
    rows:        5,
  },
]

function countWords(text) {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length
}

function WordLimitedTextarea({ fieldKey, label, hint, maxWords, rows, value, onChange }) {
  const words    = countWords(value)
  const over     = words > maxWords
  const nearLimit = words >= maxWords * 0.9 && !over

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <Label className="text-slate-700">{label}</Label>
        <span className={`text-xs font-medium ${
          over ? 'text-red-500' : nearLimit ? 'text-amber-500' : 'text-slate-400'
        }`}>
          {words} / {maxWords} words
        </span>
      </div>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      <textarea
        rows={rows}
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`w-full border rounded-md px-3 py-2 text-sm text-slate-700 resize-y focus:outline-none focus:ring-2 ${
          over
            ? 'border-red-300 focus:ring-red-400'
            : 'border-slate-200 focus:ring-blue-500'
        }`}
        placeholder={`Write up to ${maxWords} words…`}
      />
      {over && (
        <p className="text-xs text-red-500">
          Over the {maxWords}-word limit by {words - maxWords} words. Please shorten this section.
        </p>
      )}
    </div>
  )
}

export default function StepAnnex2({ data, updateData }) {
  return (
    <div className="space-y-6">
      <p className="text-xs text-slate-400 bg-slate-50 rounded-lg px-4 py-2.5">
        All fields in this section have strict word limits as per the GCE guidelines.
        Submissions exceeding any limit will be flagged during Stage 1 screening.
      </p>
      {FIELDS.map(f => (
        <WordLimitedTextarea
          key={f.key}
          fieldKey={f.key}
          label={f.label}
          hint={f.hint}
          maxWords={f.maxWords}
          rows={f.rows}
          value={data[f.key]}
          onChange={val => updateData({ [f.key]: val })}
        />
      ))}
    </div>
  )
}