import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const MOCK_PROPOSAL = {
  id: 1,
  title: 'Low-cost neonatal monitoring device',
  pi: 'Abebe Bekele',
  institution: 'Addis Ababa University',
  call: '2025 Seed Grant',
  abstract: 'This project aims to develop...',
  fullProposal: 'Proposal content would be here...',
}

// Stage 1 criteria (Pass/Fail)
const STAGE1_CRITERIA = [
  { id: 'eligibility', label: 'Eligibility (PI qualification, institution type)', pass: null },
  { id: 'formatting', label: 'Formatting compliance (Annex structure, font, margins)', pass: null },
  { id: 'wordLimits', label: 'Word limits respected (Annex 2 sections)', pass: null },
  { id: 'attachments', label: 'Required attachments present (CV, Financial plan, Bank guarantee if individual)', pass: null },
]

// Stage 2 Step 1 criteria (Mandatory threshold)
const STAGE2_STEP1 = [
  { id: 'innovativeness', label: 'Innovativeness (Is this truly novel?)', pass: null, threshold: 'Must pass' },
  { id: 'relevance', label: 'Relevance to priority areas', pass: null, threshold: 'Must pass' },
  { id: 'maturity', label: 'Technical maturity / readiness level', pass: null, threshold: 'Must pass' },
  { id: 'compliance', label: 'Compliance with ethical guidelines', pass: null, threshold: 'Must pass' },
]

// Stage 2 Step 2 criteria (Scored out of 100)
const STAGE2_STEP2 = [
  { id: 'societalImpact', label: 'Societal impact / health outcomes', score: null, max: 20 },
  { id: 'feasibility', label: 'Feasibility and implementation plan', score: null, max: 20 },
  { id: 'teamCapacity', label: 'Team capacity and track record', score: null, max: 15 },
  { id: 'valueForMoney', label: 'Value for money / cost-effectiveness', score: null, max: 15 },
  { id: 'sustainability', label: 'Sustainability beyond grant period', score: null, max: 10 },
  { id: 'monitoring', label: 'M&E framework and indicators', score: null, max: 10 },
  { id: 'scalability', label: 'Scalability and replication potential', score: null, max: 10 },
]

export default function ReviewerInterface() {
  const [stage, setStage] = useState(1) // 1, 2, or 3
  const [coiSigned, setCoiSigned] = useState(false)
  const [coiDeclared, setCoiDeclared] = useState(false)
  const [coiDetails, setCoiDetails] = useState('')
  const [stage1Criteria, setStage1Criteria] = useState(STAGE1_CRITERIA)
  const [stage2Step1, setStage2Step1] = useState(STAGE2_STEP1)
  const [stage2Step2, setStage2Step2] = useState(STAGE2_STEP2)
  const [submitted, setSubmitted] = useState(false)
  const [defenseScore, setDefenseScore] = useState('')

  const updateStage1 = (id, pass) => {
    setStage1Criteria(c => c.map(crit => crit.id === id ? { ...crit, pass } : crit))
  }

  const updateStage2Step1 = (id, pass) => {
    setStage2Step1(c => c.map(crit => crit.id === id ? { ...crit, pass } : crit))
  }

  const updateStage2Step2 = (id, score) => {
    setStage2Step2(c => c.map(crit => crit.id === id ? { ...crit, score: parseInt(score) || 0 } : crit))
  }

  const checkStage1Pass = () => {
    return stage1Criteria.every(c => c.pass === true)
  }

  const checkStage2Step1Pass = () => {
    return stage2Step1.every(c => c.pass === true)
  }

  const calculateStage2Score = () => {
    const total = stage2Step2.reduce((sum, c) => sum + (c.score || 0), 0)
    return total
  }

  const submitStage1 = () => {
    if (checkStage1Pass()) {
      setSubmitted(true)
      alert('Stage 1 screening passed! Proposal moves to Stage 2.')
    } else {
      alert('❌ Proposal rejected: One or more criteria failed. "One F makes overall F" rule applied.')
    }
  }

  const submitStage2 = () => {
    if (!checkStage2Step1Pass()) {
      alert('❌ Proposal rejected: Mandatory criteria not met. Scorecard locked.')
      return
    }
    const score = calculateStage2Score()
    if (score < 50) {
      alert(`❌ Proposal automatically rejected: Score (${score}/100) is below 50% threshold.`)
    } else {
      alert(`✅ Stage 2 complete! Score: ${score}/100. Proposal moves to Stage 3.`)
    }
  }

  const submitStage3 = () => {
    const score = parseInt(defenseScore) || 0
    if (score < 0 || score > 25) {
      alert('Defense score must be between 0 and 25.')
      return
    }
    const stage2Score = calculateStage2Score()
    const finalScore = (stage2Score * 0.75) + score
    alert(`✅ Defense score submitted! Final Score: ${finalScore.toFixed(1)}/100 (Stage 2: ${stage2Score} converted to 75% = ${(stage2Score * 0.75).toFixed(1)} + Defense: ${score})`)
  }

  const declareCOI = () => {
    setCoiDeclared(true)
    alert('COI declared. Admin has been notified to reassign this proposal to another reviewer.')
  }

  const signCOI = () => {
    setCoiSigned(true)
    alert('COI declaration signed. You now have access to the full proposal.')
  }

  // COI Declaration View - Shows only summary before access
  if (!coiSigned && stage >= 2) {
    return (
      <div className="max-w-2xl mx-auto mt-16">
        <Card>
          <CardContent className="pt-8 text-center">
            <h2 className="text-xl font-semibold mb-4">Conflict of Interest Declaration (Annex 4)</h2>
            <p className="text-slate-600 mb-2">
              Before accessing the full proposal, you must declare any conflicts of interest.
            </p>
            
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm font-medium text-slate-800 mb-2">Proposal Summary</p>
              <p className="text-sm text-slate-600">
                <strong>Title:</strong> {MOCK_PROPOSAL.title}<br />
                <strong>PI:</strong> {MOCK_PROPOSAL.pi}<br />
                <strong>Institution:</strong> {MOCK_PROPOSAL.institution}<br />
                <strong>Call:</strong> {MOCK_PROPOSAL.call}
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm font-medium text-amber-800 mb-2">Do you have any conflict of interest?</p>
              <p className="text-xs text-amber-700 mb-3">
                Financial, collaborative, personal, or institutional relationship with the applicant or institution.
              </p>
              
              {!coiDeclared ? (
                <div className="space-y-3">
                  <div className="flex gap-3 justify-center">
                    <Button 
                      variant="outline" 
                      onClick={declareCOI}
                      className="border-red-300 text-red-700 hover:bg-red-50"
                    >
                      Yes, I have a conflict
                    </Button>
                    <Button onClick={() => setCoiDeclared(true)}>
                      No, I have no conflict
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <Label htmlFor="coiDetails">Please specify the nature of your conflict:</Label>
                  <Input
                    id="coiDetails"
                    value={coiDetails}
                    onChange={e => setCoiDetails(e.target.value)}
                    placeholder="Describe your conflict of interest..."
                    className="w-full"
                  />
                  <Button 
                    onClick={declareCOI}
                    className="w-full bg-red-600 hover:bg-red-700"
                  >
                    Submit COI Declaration
                  </Button>
                </div>
              )}
            </div>

            {!coiDeclared && (
              <div className="flex gap-3 justify-center">
                <Button onClick={signCOI} disabled={coiDeclared}>
                  Sign COI Declaration & Access Proposal
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Reviewer interface</h1>
        <p className="text-slate-500 text-sm mt-1">{MOCK_PROPOSAL.title} · {MOCK_PROPOSAL.pi}</p>
      </div>

      {/* Stage selector */}
      <div className="flex gap-2 border-b border-slate-200">
        {[1, 2, 3].map(s => (
          <button
            key={s}
            onClick={() => setStage(s)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              stage === s ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'
            }`}
          >
            Stage {s} {s === 1 && '(Screening)'} {s === 2 && '(In-depth)'} {s === 3 && '(Defense)'}
          </button>
        ))}
      </div>

      {stage === 1 && (
        <Card>
          <CardContent className="pt-6 space-y-5">
            <h2 className="font-semibold">Stage 1: Screening Checklist (Pass/Fail)</h2>
            <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded">
              ⚠️ Rule: If ANY criterion fails → Proposal automatically rejected
            </p>
            
            {stage1Criteria.map(crit => (
              <div key={crit.id} className="space-y-2">
                <p className="text-sm font-medium">{crit.label}</p>
                <div className="flex gap-3">
                  {['Pass', 'Fail'].map(option => (
                    <label key={option} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={crit.id}
                        checked={crit.pass === (option === 'Pass')}
                        onChange={() => updateStage1(crit.id, option === 'Pass')}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
            ))}
            
            <Button onClick={submitStage1} className="w-full">
              Submit Stage 1 Screening
            </Button>
          </CardContent>
        </Card>
      )}

      {stage === 2 && (
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-5">
              <h2 className="font-semibold">Step 1: Mandatory Criteria (All must pass)</h2>
              {stage2Step1.map(crit => (
                <div key={crit.id} className="space-y-2">
                  <p className="text-sm font-medium">{crit.label}</p>
                  <div className="flex gap-3">
                    {['Pass', 'Fail'].map(option => (
                      <label key={option} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`step1-${crit.id}`}
                          checked={crit.pass === (option === 'Pass')}
                          onChange={() => updateStage2Step1(crit.id, option === 'Pass')}
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-5">
              <h2 className="font-semibold">Step 2: Scored Criteria (Out of 100)</h2>
              {stage2Step2.map(crit => (
                <div key={crit.id} className="space-y-2">
                  <div className="flex justify-between">
                    <p className="text-sm font-medium">{crit.label}</p>
                    <span className="text-xs text-slate-400">Max: {crit.max}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={crit.max}
                    value={crit.score || 0}
                    onChange={e => updateStage2Step2(crit.id, e.target.value)}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs">
                    <span>0</span>
                    <span className="font-medium">{crit.score || 0} / {crit.max}</span>
                    <span>{crit.max}</span>
                  </div>
                </div>
              ))}
              
              <div className="pt-4 border-t">
                <p className="text-lg font-semibold">Total Score: {calculateStage2Score()} / 100</p>
                {calculateStage2Score() < 50 && (
                  <p className="text-red-600 text-sm mt-1">⚠️ Below 50% threshold → Auto-rejection</p>
                )}
              </div>
              
              <Button onClick={submitStage2} className="w-full">
                Submit Stage 2 Review
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {stage === 3 && (
        <Card>
          <CardContent className="pt-6 space-y-5">
            <h2 className="font-semibold">Stage 3: Defense Evaluation</h2>
            <p className="text-sm text-slate-500">Taskforce consensus scoring after the defense session.</p>
            
            <div className="space-y-4">
              <div>
                <Label>Defense score (out of 25)</Label>
                <Input 
                  type="number" 
                  min="0" 
                  max="25"
                  value={defenseScore}
                  onChange={e => setDefenseScore(e.target.value)}
                  placeholder="Enter defense score (0-25)"
                  className="mt-1"
                />
              </div>
              
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">Formula applied automatically:</p>
                <p className="text-sm">(Stage 2 Score converted to 75%) + (Defense Score out of 25) = Final Score</p>
                <p className="text-xs text-slate-500 mt-1">Example: 80/100 (stage2) = 60 + 18 (defense) = 78% final</p>
                
                {defenseScore && (
                  <div className="mt-3 pt-3 border-t border-slate-200">
                    <p className="text-sm font-medium">
                      Preview: ({calculateStage2Score()} × 0.75) + {defenseScore} = {((calculateStage2Score() * 0.75) + parseInt(defenseScore || 0)).toFixed(1)}/100
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            <Button onClick={submitStage3} className="w-full" disabled={!defenseScore}>
              Submit Final Defense Score
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}