import { createContext, useContext, useEffect, useState } from 'react';

const USERS_KEY = 'fitflow_users'
const SESSION_KEY = 'fitflow_current_user'

function loadUsers() {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : {}
}
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
}
function loadSession() {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
}
function saveSession(user) {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    else localStorage.removeItem(SESSION_KEY)
}

const AuthContext = createContext({ user: null, signIn: () => {}, signUp: () => {}, signOut: () => {}, updateProfile: () => {} })

export function AuthProvider({ children }) {
    const [users, setUsers] = useState(loadUsers())
    const [user, setUser] = useState(loadSession())

    useEffect(() => saveUsers(users), [users])
    useEffect(() => saveSession(user), [user])

    function signUp({ name, email, password }) {
        const key = email.toLowerCase().trim()
        if (users[key]) throw new Error('Account already exists')
        const newUser = { id: key, name, email: key, password }
        const next = { ...users, [key]: newUser }
        setUsers(next)
        setUser({ id: newUser.id, name: newUser.name, email: newUser.email })
    }

    function signIn({ email, password }) {
        const key = email.toLowerCase().trim()
        const u = users[key]
        if (!u || u.password !== password) throw new Error('Invalid credentials')
        setUser({ id: u.id, name: u.name, email: u.email })
    }

    function signOut() { setUser(null) }

    function updateProfile(updates = {}) {
        if (!user) return
        const key = user.email
        setUsers(prev => {
            const existing = prev[key] || { id: key, email: key, name: '' }
            const nextUser = { ...existing, ...updates }
            return { ...prev, [key]: nextUser }
        })
        setUser(prev => prev ? { ...prev, ...updates } : prev)
    }

    const value = { user, signIn, signUp, signOut, updateProfile }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    return useContext(AuthContext)
}





