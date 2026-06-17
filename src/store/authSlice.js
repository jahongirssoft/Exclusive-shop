import { createSlice } from '@reduxjs/toolkit'

const STORAGE_USERS_KEY = 'exclusive-users'
const STORAGE_CURRENT_USER_KEY = 'exclusive-current-user'

function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_USERS_KEY)
    if (raw) return JSON.parse(raw)
    
    const defaultUser = {
      name: 'Demo User',
      emailOrPhone: 'user@gmail.com',
      password: 'user123',
      firstName: 'Demo',
      lastName: 'User',
      email: 'user@gmail.com',
      phone: '',
      address: '123 E-Commerce St, Tech City',
    }
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify([defaultUser]))
    return [defaultUser]
  } catch {
    return []
  }
}

function loadCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const initialState = {
  users: loadUsers(),
  currentUser: loadCurrentUser(),
  isAuthenticated: !!loadCurrentUser(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signupSuccess: (state, action) => {
      const newUser = action.payload
      state.users.push(newUser)
      state.currentUser = newUser
      state.isAuthenticated = true
      
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(state.users))
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(newUser))
    },
    loginSuccess: (state, action) => {
      const user = action.payload
      state.currentUser = user
      state.isAuthenticated = true
      
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(user))
    },
    logout: (state) => {
      state.currentUser = null
      state.isAuthenticated = false
      localStorage.removeItem(STORAGE_CURRENT_USER_KEY)
    },
    updateProfile: (state, action) => {
      if (!state.currentUser) return
      const updatedUser = {
        ...state.currentUser,
        ...action.payload,
      }
      state.currentUser = updatedUser
      
      // Update in users array too
      state.users = state.users.map((u) => 
        u.emailOrPhone === updatedUser.emailOrPhone ? updatedUser : u
      )
      
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(state.users))
      localStorage.setItem(STORAGE_CURRENT_USER_KEY, JSON.stringify(updatedUser))
    }
  }
})

export const { signupSuccess, loginSuccess, logout, updateProfile } = authSlice.actions
export default authSlice.reducer
