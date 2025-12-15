import {useState} from 'react'

import {useAuth} from '../context/AuthContext'

const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const {login} = useAuth()

    const handleSubmit = e => {
        e.preventDefault()
        const result = login(username, password)
        if(!result.success) {
            setError(result.message)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-blue-50">
            <div className='w-full max-w-md rounded-lg bg-white p-8 shadow-md'>
                <h1 className='mb-6 text-center text-2xl font-bold text-gray-800'>Task Manager Login</h1>
                {error && <div className='mb-4 rounded bg-red-100 p-3 text-red-700'>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className='mb-4'>
                        <label className='mb-2 block text-sm font-bold text-gray-800'>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full rounded border px-3 py-2 text-gray-700 focus:outline-none focus:ring focus:ring-blue-500"
                            placeholder='Username'
                        />
                    </div>
                    <div className='mb-6'>
                        <label className='mb-2 block text-sm font-bold text-gray-800'>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded border px-3 py-2 text-gray-700 focus:outline-none focus:ring focus:ring-blue-500"
                            placeholder='Password'
                        />
                    </div>
                    <button type="submit" className="w-full rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 focus:outline-none focus:ring focus:ring-blue-500">Login</button>
                </form>
                <div className='mt-4 text-center text-xs text-gray-500'>
                    <h1 className='text-xs text-blue-500 font-bold'>Default Credentials</h1>
                    <p>Admin: admin / admin123</p>
                    <p>User: user / user123</p>
                </div>
            </div>
        </div>
    )
}

export default Login