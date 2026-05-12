import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

function countWords(text) {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length
}

const ROLES = ['Co-Investigator', 'Research Assistant', 'Data Manager', 'Field Officer', 'Consultant', 'Other']

export default function StepAnnex3({ data, updateData }) {
  const [member, setMember] = useState({ name: '', role: '', institution: '', email: '' })

  const addMember = () => {
    if (!member.name || !member.role) return
    updateData({ teamMembers: [...data.teamMembers, { ...member, id: Date.now() }] })
    setMember({ name: '', role: '', institution: '', email: '' })
  }

  const removeMember = (id) => {
    updateData({ teamMembers: data.teamMembers.filter(m => m.id !== id) })
  }

  const budgetWords  = countWords(data.budgetJustification)
  const budgetOver   = budgetWords > 500
  const budgetNear   = budgetWords >= 450 && !budgetOver

  return (
    <div className="space-y-6">

      {/* Team members */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Team members</p>

        {data.teamMembers.length > 0 && (
          <div className="space-y-2 mb-4">
            {data.teamMembers.map(m => (
              <div key={m.id} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm">
                <div>
                  <span className="font-medium text-slate-700">{m.name}</span>
                  <span className="text-slate-400 mx-1.5">·</span>
                  <span className="text-slate-500">{m.role}</span>
                  {m.institution && (
                    <span className="text-slate-400 text-xs ml-2">({m.institution})</span>
                  )}
                </div>
                <button
                  onClick={() => removeMember(m.id)}
                  className="text-slate-300 hover:text-red-500 text-lg leading-none transition-colors ml-3"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add member form */}
        <div className="border border-dashed border-slate-200 rounded-lg p-4 space-y-3">
          <p className="text-xs text-slate-400">Add a team member</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">Full name</Label>
              <Input
                value={member.name}
                onChange={e => setMember(m => ({ ...m, name: e.target.value }))}
                placeholder="Dr. Meron Alemu"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Role</Label>
              <select
                value={member.role}
                onChange={e => setMember(m => ({ ...m, role: e.target.value }))}
                className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select role</option>
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Institution</Label>
              <Input
                value={member.institution}
                onChange={e => setMember(m => ({ ...m, institution: e.target.value }))}
                placeholder="Jimma University"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Email</Label>
              <Input
                type="email"
                value={member.email}
                onChange={e => setMember(m => ({ ...m, email: e.target.value }))}
                placeholder="member@institution.et"
              />
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addMember}
            disabled={!member.name || !member.role}
          >
            + Add member
          </Button>
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Budget</p>

        <div className="space-y-1.5">
          <Label>Total requested budget (ETB) *</Label>
          <Input
            type="number"
            value={data.totalBudget}
            onChange={e => updateData({ totalBudget: e.target.value })}
            placeholder="e.g. 450000"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between">
            <Label>Budget justification *</Label>
            <span className={`text-xs font-medium ${
              budgetOver ? 'text-red-500' : budgetNear ? 'text-amber-500' : 'text-slate-400'
            }`}>
              {budgetWords} / 500 words
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Provide a line-by-line justification for all budget items.
          </p>
          <textarea
            rows={6}
            value={data.budgetJustification}
            onChange={e => updateData({ budgetJustification: e.target.value })}
            className={`w-full border rounded-md px-3 py-2 text-sm text-slate-700 resize-y focus:outline-none focus:ring-2 ${
              budgetOver ? 'border-red-300 focus:ring-red-400' : 'border-slate-200 focus:ring-blue-500'
            }`}
            placeholder="Personnel: ETB 200,000 — Research assistant (12 months)…"
          />
          {budgetOver && (
            <p className="text-xs text-red-500">
              Over the 500-word limit by {budgetWords - 500} words.
            </p>
          )}
        </div>
      </div>

    </div>
  )
}