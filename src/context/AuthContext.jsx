import { createContext, useContext, useState } from 'react'
import { LOGIN_URL } from '../config'

const AuthContext = createContext(null)
const STORAGE_KEY = 'stargazing-user'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY))
    } catch {
      return null
    }
  })

  const login = async (username, password) => {
    const response = await fetch(LOGIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password}),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message ?? `HTTP ${response.status}`)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setUser(data)
  }

  
  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
