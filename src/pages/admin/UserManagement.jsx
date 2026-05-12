import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const MOCK_USERS = [
  { id: 1, name: 'Abebe Bekele', email: 'abebe@gce.et', role: 'applicant', status: 'active', joined: '2025-01-15' },
  { id: 2, name: 'Selamawit Haile', email: 'selam@gce.et', role: 'admin', status: 'active', joined: '2025-01-10' },
  { id: 3, name: 'Dawit Tadesse', email: 'dawit@gce.et', role: 'reviewer', status: 'active', joined: '2025-02-01' },
  { id: 4, name: 'Meron Alemu', email: 'meron@gce.et', role: 'finance', status: 'inactive', joined: '2025-01-20' },
  { id: 5, name: 'Tigist Worku', email: 'tigist@gce.et', role: 'observer', status: 'active', joined: '2025-03-05' },
]

const ROLES = ['applicant', 'screening', 'taskforce', 'finance', 'observer', 'admin']

export default function UserManagement() {
  const [users, setUsers] = useState(MOCK_USERS)
  const [showInviteForm, setShowInviteForm] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'reviewer' })

  const toggleUserStatus = (id) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
    ))
  }

  const inviteUser = () => {
    if (newUser.name && newUser.email) {
      const newId = Math.max(...users.map(u => u.id)) + 1
      setUsers([...users, { 
        ...newUser, 
        id: newId, 
        status: 'active', 
        joined: new Date().toISOString().split('T')[0] 
      }])
      setNewUser({ name: '', email: '', role: 'reviewer' })
      setShowInviteForm(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">User management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage system users and their roles</p>
        </div>
        <Button onClick={() => setShowInviteForm(!showInviteForm)}>
          + Invite user
        </Button>
      </div>

      {/* Invite form */}
      {showInviteForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Invite new user</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label>Full name</Label>
                <Input 
                  value={newUser.name}
                  onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <Label>Email address</Label>
                <Input 
                  type="email"
                  value={newUser.email}
                  onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                  placeholder="user@example.com"
                />
              </div>
              <div>
                <Label>Role</Label>
                <select
                  value={newUser.role}
                  onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm"
                >
                  {ROLES.map(role => (
                    <option key={role} value={role}>{role.toUpperCase()}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <Button onClick={inviteUser}>Send invitation</Button>
                <Button variant="outline" onClick={() => setShowInviteForm(false)}>Cancel</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Users table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-slate-200">
                <tr className="text-left">
                  <th className="pb-3 font-medium text-slate-500">Name</th>
                  <th className="pb-3 font-medium text-slate-500">Email</th>
                  <th className="pb-3 font-medium text-slate-500">Role</th>
                  <th className="pb-3 font-medium text-slate-500">Status</th>
                  <th className="pb-3 font-medium text-slate-500">Joined</th>
                  <th className="pb-3 font-medium text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} className="border-b border-slate-100">
                    <td className="py-3">{user.name}</td>
                    <td className="py-3">{user.email}</td>
                    <td className="py-3">
                      <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        user.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3">{user.joined}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => toggleUserStatus(user.id)}
                          className="text-xs text-blue-600 hover:underline"
                        >
                          {user.status === 'active' ? 'Deactivate' : 'Activate'}
                        </button>
                        {user.role !== 'admin' && (
                          <button className="text-xs text-red-600 hover:underline">Delete</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}