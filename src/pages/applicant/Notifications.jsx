import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'info', title: 'New Call for Proposals Open', message: '2025 Seed Grant call is now accepting applications. Deadline: June 30, 2025.', date: '2025-06-01', read: false },
  { id: 2, type: 'success', title: 'Proposal Submitted Successfully', message: 'Your proposal "Low-cost neonatal monitoring device" has been submitted and is now under review.', date: '2025-05-28', read: false },
  { id: 3, type: 'warning', title: 'Report Due Soon', message: 'Quarterly progress report for your grant is due on June 15, 2025.', date: '2025-05-25', read: true },
  { id: 4, type: 'info', title: 'Grant Agreement Signed', message: 'Your grant agreement has been signed and approved. First disbursement will be processed within 7 days.', date: '2025-05-20', read: true },
  { id: 5, type: 'error', title: 'Document Upload Failed', message: 'Financial plan upload failed. Please ensure the file is in PDF format and try again.', date: '2025-05-18', read: true },
]

const TYPE_COLORS = {
  info: 'bg-blue-50 text-blue-700 border-blue-200',
  success: 'bg-green-50 text-green-700 border-green-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-red-50 text-red-700 border-red-200',
}

const TYPE_ICONS = {
  info: 'ℹ️',
  success: '✅',
  warning: '⚠️',
  error: '❌',
}

export default function Notifications() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)
  const [filter, setFilter] = useState('all') // all, unread

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Notifications</h1>
          <p className="text-slate-500 text-sm mt-1">Stay updated on your proposals and grants</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Mark All as Read
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-blue-600">{notifications.length}</p>
            <p className="text-sm text-slate-500 mt-1">Total notifications</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-amber-600">{unreadCount}</p>
            <p className="text-sm text-slate-500 mt-1">Unread</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="pt-5 pb-4">
            <p className="text-2xl font-semibold text-green-600">
              {notifications.filter(n => n.type === 'success').length}
            </p>
            <p className="text-sm text-slate-500 mt-1">Success messages</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          All
        </Button>
        <Button
          variant={filter === 'unread' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('unread')}
        >
          Unread ({unreadCount})
        </Button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="pt-8 text-center text-slate-500">
              No notifications found
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map(notification => (
            <Card 
              key={notification.id} 
              className={`shadow-sm ${!notification.read ? 'border-l-4 border-l-blue-500' : ''}`}
            >
              <CardContent className="pt-5">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${TYPE_COLORS[notification.type]}`}>
                    {TYPE_ICONS[notification.type]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h3 className={`font-medium ${!notification.read ? 'text-slate-900' : 'text-slate-600'}`}>
                          {notification.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">{notification.date}</p>
                      </div>
                      {!notification.read && (
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => markAsRead(notification.id)}
                        >
                          Mark as read
                        </Button>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mt-2">{notification.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
