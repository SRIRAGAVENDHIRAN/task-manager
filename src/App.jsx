import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './components/Login'
import AdminDashboard from './components/AdminDashboard'
import UserDashboard from './components/UserDashboard'

import './App.css'


const AppContent = () => {
  const {user, logout} = useAuth()
  
  if(!user) return <Login />

  if(user.role === 'admin') return <AdminDashboard />

  if(user.role === 'user') return <UserDashboard />

  // For regular users
  return (
    <div className='p-10'>
      <h1 className='text-2xl'>User Dashboard</h1>
      <button className='mt-4 rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600' onClick={logout}>Logout</button>
    </div>
  )
}

export default function App() {
  return <AuthProvider>
    <AppContent />
  </AuthProvider>
}
