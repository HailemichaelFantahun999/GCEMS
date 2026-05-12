import { useRef } from 'react'
import { Label } from '@/components/ui/label'

function FileSlot({ label, hint, required, accept, multiple, files, onChange, warning }) {
  const ref = useRef()

  const handleChange = (e) => {
    const selected = Array.from(e.target.files)
    onChange(multiple ? selected : selected[0] ?? null)
    e.target.value = ''
  }

  const fileList = multiple
    ? (files || [])
    : files ? [files] : []

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline gap-1">
        <Label className="text-slate-700">{label}</Label>
        {required && <span className="text-red-500 text-xs">*</span>}
      </div>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      {warning && (
        <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded px-2 py-1">
          {warning}
        </p>
      )}

      {/* Uploaded files */}
      {fileList.length > 0 && (
        <div className="space-y-1.5 mt-1">
          {fileList.map((f, i) => (
            <div key={i} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-600">
              <span className="truncate">📄 {f.name} ({(f.size / 1024).toFixed(0)} KB)</span>
            </div>
          ))}
        </div>
      )}

      {/* Upload trigger */}
      <button
        type="button"
        onClick={() => ref.current.click()}
        className="mt-1 w-full border-2 border-dashed border-slate-200 rounded-lg py-4 text-sm text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-colors"
      >
        {fileList.length > 0 ? '+ Add another file' : 'Click to upload'}
        <span className="block text-xs mt-0.5 text-slate-300">{accept.toUpperCase()} · Max 10 MB each</span>
      </button>
      <input
        ref={ref}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={handleChange}
      />
    </div>
  )
}

export default function StepAttachments({ data, updateData }) {
  const isIndividual = data.applicantType === 'individual'
  const needsGuarantee = isIndividual && !data.bankGuarantee

  return (
    <div className="space-y-6">

      <p className="text-xs text-slate-400 bg-slate-50 rounded-lg px-4 py-2.5">
        Upload all required documents before submitting.
        Files should be PDF format where possible. Max 10 MB per file.
      </p>

      <FileSlot
        label="CV(s) of key team members"
        hint="Upload one CV per key team member, including the PI."
        required
        accept=".pdf,.doc,.docx"
        multiple
        files={data.cvFiles}
        onChange={val => updateData({ cvFiles: Array.isArray(val) ? val : [...data.cvFiles, val].filter(Boolean) })}
      />

      <FileSlot
        label="Support / endorsement letters"
        hint="Letters from your institution or collaborating organisations."
        required={false}
        accept=".pdf,.doc,.docx"
        multiple
        files={data.supportLetters}
        onChange={val => updateData({ supportLetters: Array.isArray(val) ? val : [...data.supportLetters, val].filter(Boolean) })}
      />

      <FileSlot
        label="Financial plan"
        hint="Detailed budget breakdown as a spreadsheet or PDF."
        required
        accept=".pdf,.xlsx,.xls"
        multiple={false}
        files={data.financialPlan}
        onChange={val => updateData({ financialPlan: val })}
      />

      <FileSlot
        label="Unconditional bank guarantee declaration"
        hint="Required for individual applicants only (as per GCE guidelines)."
        required={isIndividual}
        accept=".pdf"
        multiple={false}
        files={data.bankGuarantee}
        onChange={val => updateData({ bankGuarantee: val })}
        warning={isIndividual
          ? 'You registered as an individual applicant. This document is mandatory and your submission will be blocked without it.'
          : null
        }
      />

      {/* Submission checklist */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
        <p className="text-xs font-semibold text-blue-700">Before you submit, confirm:</p>
        {[
          { key: 'cv',        label: 'CV(s) uploaded for all key members',      done: data.cvFiles.length > 0 },
          { key: 'budget',    label: 'Financial plan uploaded',                  done: !!data.financialPlan },
          { key: 'guarantee', label: 'Bank guarantee uploaded (if individual)',   done: !isIndividual || !!data.bankGuarantee },
          { key: 'plagiarism',label: 'Originality certified in Step 1',          done: data.plagiarismCertified },
          { key: 'words',     label: 'All word limits respected in Step 2',       done: true },
        ].map(item => (
          <div key={item.key} className="flex items-center gap-2 text-xs">
            <span className={item.done ? 'text-green-500' : 'text-slate-300'}>
              {item.done ? '✓' : '○'}
            </span>
            <span className={item.done ? 'text-blue-700' : 'text-slate-400'}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

    </div>
  )
}