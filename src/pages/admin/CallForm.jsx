import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'

const GRANT_TYPES = ['Seed Grant', 'Transition to Scale', 'Validation Test']
const PRIORITY_AREAS = ['Maternal Health', 'AMR', 'Nutrition', 'NCD', 'Mental Health', 'Malaria', 'Tuberculosis', 'HIV']

export default function CallForm() {
  const { callId } = useParams()
  const navigate = useNavigate()
  const isEditing = !!callId

  const [form, setForm] = useState({
    title: isEditing ? '2025 Seed Grant' : '',
    type: isEditing ? 'Seed Grant' : '',
    description: isEditing ? 'Supports early-stage health innovations with proof-of-concept potential.' : '',
    priorityAreas: isEditing ? ['Maternal Health', 'AMR'] : [],
    startDate: isEditing ? '2025-06-01' : '',
    endDate: isEditing ? '2025-08-15' : '',
    maxBudget: isEditing ? '500000' : '',
    guidelines: '',
  })

  const updateField = (field, value) => setForm(f => ({ ...f, [field]: value }))

  const togglePriority = (area) => {
    setForm(f => ({
      ...f,
      priorityAreas: f.priorityAreas.includes(area)
        ? f.priorityAreas.filter(a => a !== area)
        : [...f.priorityAreas, area]
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: API call to save call
    console.log('Saving call:', form)
    navigate('/admin/calls')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">
          {isEditing ? 'Edit call' : 'Create new call'}
        </h1>
        <p className="text-slate-500 text-sm mt-1">Configure the grant competition details</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="shadow-sm">
          <CardContent className="pt-6 space-y-5">
            <div className="space-y-1.5">
              <Label>Call title *</Label>
              <Input 
                value={form.title}
                onChange={e => updateField('title', e.target.value)}
                placeholder="e.g., 2025 Seed Grant"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label>Grant type *</Label>
              <select
                value={form.type}
                onChange={e => updateField('type', e.target.value)}
                className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm"
                required
              >
                <option value="">Select grant type</option>
                {GRANT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label>Description</Label>
              <textarea
                rows={3}
                value={form.description}
                onChange={e => updateField('description', e.target.value)}
                className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm resize-y"
                placeholder="Describe the objectives of this call..."
              />
            </div>

            <div className="space-y-1.5">
              <Label>Priority areas</Label>
              <div className="flex flex-wrap gap-2">
                {PRIORITY_AREAS.map(area => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => togglePriority(area)}
                    className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                      form.priorityAreas.includes(area)
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Start date *</Label>
                <Input 
                  type="date"
                  value={form.startDate}
                  onChange={e => updateField('startDate', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label>End date (deadline) *</Label>
                <Input 
                  type="date"
                  value={form.endDate}
                  onChange={e => updateField('endDate', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Maximum budget (ETB)</Label>
              <Input 
                type="number"
                value={form.maxBudget}
                onChange={e => updateField('maxBudget', e.target.value)}
                placeholder="e.g., 500000"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Submission guidelines (optional)</Label>
              <textarea
                rows={4}
                value={form.guidelines}
                onChange={e => updateField('guidelines', e.target.value)}
                className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm resize-y"
                placeholder="Additional instructions for applicants..."
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit">
            {isEditing ? 'Update call' : 'Create call'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/admin/calls')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}