import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import StepAnnex1 from './Proposal-steps/StepAnnex1'
import StepAnnex2 from './Proposal-steps/StepAnnex2'
import StepAnnex3 from './Proposal-steps/StepAnnex3'
import StepAttachments from './Proposal-steps/StepAttachments'

const STEPS = [
  { id: 1, label: 'Annex 1',      title: 'Basic information'   },
  { id: 2, label: 'Annex 2',      title: 'Project details'     },
  { id: 3, label: 'Annex 3',      title: 'Team & budget'       },
  { id: 4, label: 'Attachments',  title: 'Supporting documents'},
]

const INITIAL_DATA = {
  // Annex 1
  grantType:          '',
  projectTitle:       '',
  piName:             '',
  piEmail:            '',
  piPhone:            '',
  piPosition:         '',
  institution:        '',
  institutionType:    '',
  region:             '',
  applicantType:      '',  // 'individual' | 'team'
  plagiarismCertified: false,

  // Annex 2
  essenceOfIdea:      '',   // max 1000 words
  problemStatement:   '',   // max 500 words
  objectives:         '',   // max 300 words
  innovation:         '',   // max 400 words
  targetBeneficiaries:'',  // max 300 words
  expectedOutcomes:   '',   // max 400 words

  // Annex 3
  teamMembers:        [],
  totalBudget:        '',
  budgetJustification:'',  // max 500 words

  // Attachments
  cvFiles:            [],
  supportLetters:     [],
  financialPlan:      null,
  bankGuarantee:      null,  // required if applicantType === 'individual'
}

export default function ProposalForm() {
  const { callId } = useParams()
  const navigate   = useNavigate()
  const [step, setStep]   = useState(1)
  const [data, setData]   = useState(INITIAL_DATA)
  const [errors, setErrors] = useState({})

  const updateData = (fields) => setData(d => ({ ...d, ...fields }))

  const next = () => setStep(s => Math.min(s + 1, STEPS.length))
  const back = () => setStep(s => Math.max(s - 1, 1))

  const handleSubmit = async () => {
    // TODO: POST /api/proposals/ with FormData
    console.log('Submitting proposal for call', callId, data)
    navigate('/applicant/proposals')
  }

  const stepProps = { data, updateData, errors, setErrors }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">New proposal</h1>
        <p className="text-sm text-slate-500 mt-1">
          Complete all sections before submitting. Your progress is saved locally.
        </p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-0">
        {STEPS.map((s, i) => {
          const done    = step > s.id
          const current = step === s.id
          return (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-colors ${
                  done    ? 'bg-blue-600 border-blue-600 text-white' :
                  current ? 'bg-white border-blue-600 text-blue-600' :
                            'bg-white border-slate-200 text-slate-400'
                }`}>
                  {done ? '✓' : s.id}
                </div>
                <div className="mt-1 text-center">
                  <p className={`text-xs font-medium ${current ? 'text-blue-600' : done ? 'text-slate-600' : 'text-slate-400'}`}>
                    {s.label}
                  </p>
                  <p className="text-xs text-slate-400 hidden sm:block">{s.title}</p>
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mb-6 ${done ? 'bg-blue-600' : 'bg-slate-200'}`} />
              )}
            </div>
          )
        })}
      </div>

      {/* Step content */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-700 mb-5">
          Step {step}: {STEPS[step - 1].title}
        </h2>
        {step === 1 && <StepAnnex1 {...stepProps} />}
        {step === 2 && <StepAnnex2 {...stepProps} />}
        {step === 3 && <StepAnnex3 {...stepProps} />}
        {step === 4 && <StepAttachments {...stepProps} />}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pb-8">
        <Button variant="outline" onClick={back} disabled={step === 1}>
          ← Back
        </Button>
        <span className="text-xs text-slate-400">Step {step} of {STEPS.length}</span>
        {step < STEPS.length ? (
          <Button onClick={next}>Continue →</Button>
        ) : (
          <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
            Submit proposal
          </Button>
        )}
      </div>

    </div>
  )
}
