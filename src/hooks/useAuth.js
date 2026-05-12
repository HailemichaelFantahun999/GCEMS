import { useState, useEffect } from 'react'

// Later this will read from your JWT / React Query store.
// For now it reads from localStorage so the app survives refresh.
export function useAuth() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('gcems_user')
    return stored ? JSON.parse(stored) : null
  })

  const login = (userData) => {
    localStorage.setItem('gcems_user', JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('gcems_user')
    setUser(null)
  }

  return { user, login, logout }
}