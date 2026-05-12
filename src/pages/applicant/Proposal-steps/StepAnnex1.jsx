import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const GRANT_TYPES = ['Seed Grant', 'Transition to Scale', 'Validation Test']
const INSTITUTION_TYPES = ['University', 'Research Institute', 'NGO', 'Government Agency', 'Private Sector', 'Other']
const REGIONS = [
  'Addis Ababa', 'Afar', 'Amhara', 'Benishangul-Gumuz', 'Dire Dawa',
  'Gambela', 'Harari', 'Oromia', 'Sidama', 'SNNPR', 'Somali', 'Tigray',
]

function Field({ label, hint, error, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-slate-700">{label}</Label>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

function Select({ value, onChange, options, placeholder }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">{placeholder}</option>
      {options.map(o => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  )
}

export default function StepAnnex1({ data, updateData, errors }) {
  const u = (field) => (val) => updateData({ [field]: val })

  return (
    <div className="space-y-5">

      {/* Grant type */}
      <Field label="Grant type *" error={errors.grantType}>
        <Select
          value={data.grantType}
          onChange={u('grantType')}
          options={GRANT_TYPES}
          placeholder="Select grant type"
        />
      </Field>

      {/* Applicant type */}
      <Field label="Applicant type *" hint="Individual applicants must upload an unconditional bank guarantee.">
        <div className="flex gap-4">
          {['individual', 'team'].map(type => (
            <label key={type} className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
              <input
                type="radio"
                name="applicantType"
                value={type}
                checked={data.applicantType === type}
                onChange={() => updateData({ applicantType: type })}
                className="accent-blue-600"
              />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </label>
          ))}
        </div>
      </Field>

      {/* Project title */}
      <Field label="Project title *" error={errors.projectTitle}>
        <Input
          value={data.projectTitle}
          onChange={e => updateData({ projectTitle: e.target.value })}
          placeholder="Full title of your proposed project"
        />
      </Field>

      <hr className="border-slate-100" />
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Principal investigator</p>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Full name *" error={errors.piName}>
          <Input value={data.piName} onChange={e => updateData({ piName: e.target.value })} placeholder="Dr. Abebe Bekele" />
        </Field>
        <Field label="Position / title *">
          <Input value={data.piPosition} onChange={e => updateData({ piPosition: e.target.value })} placeholder="Associate Professor" />
        </Field>
        <Field label="Email address *" error={errors.piEmail}>
          <Input type="email" value={data.piEmail} onChange={e => updateData({ piEmail: e.target.value })} placeholder="pi@institution.et" />
        </Field>
        <Field label="Phone number *">
          <Input value={data.piPhone} onChange={e => updateData({ piPhone: e.target.value })} placeholder="+251 9XX XXX XXX" />
        </Field>
      </div>

      <hr className="border-slate-100" />
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Institution</p>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Institution name *" error={errors.institution}>
          <Input value={data.institution} onChange={e => updateData({ institution: e.target.value })} placeholder="Addis Ababa University" />
        </Field>
        <Field label="Institution type *">
          <Select value={data.institutionType} onChange={u('institutionType')} options={INSTITUTION_TYPES} placeholder="Select type" />
        </Field>
        <Field label="Region *">
          <Select value={data.region} onChange={u('region')} options={REGIONS} placeholder="Select region" />
        </Field>
      </div>

      <hr className="border-slate-100" />

      {/* Plagiarism certification */}
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={data.plagiarismCertified}
          onChange={e => updateData({ plagiarismCertified: e.target.checked })}
          className="mt-0.5 accent-blue-600"
        />
        <span className="text-sm text-slate-600">
          I certify that this proposal is original work and has not been plagiarised from any source.
          I understand that any detected plagiarism will result in immediate disqualification.
        </span>
      </label>

    </div>
  )
}