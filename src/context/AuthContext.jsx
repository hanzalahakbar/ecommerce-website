import { createContext, useContext, useState, useEffect } from 'react'
import { users } from '../data/mockData'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))

    // Find user in mock data
    const foundUser = users.find(u => u.email === email)

    if (!foundUser) {
      throw new Error('Invalid credentials')
    }

    // In real app, verify password here
    // For demo: admin@erp.com / any password works
    // customer emails / any password works

    const userData = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
      phone: foundUser.phone,
      address: foundUser.address
    }

    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('user', JSON.stringify(userData))

    return userData
  }

  const register = async (userData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))

    // Check if email exists
    const existingUser = users.find(u => u.email === userData.email)
    if (existingUser) {
      throw new Error('Email already registered')
    }

    // Create new user (in real app, this would be an API call)
    const newUser = {
      id: String(users.length + 1),
      name: userData.name,
      email: userData.email,
      role: 'customer',
      phone: userData.phone || '',
      address: userData.address || {}
    }

    setUser(newUser)
    setIsAuthenticated(true)
    localStorage.setItem('user', JSON.stringify(newUser))

    return newUser
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
  }

  const updateProfile = async (updatedData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))

    const updatedUser = { ...user, ...updatedData }
    setUser(updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))

    return updatedUser
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
