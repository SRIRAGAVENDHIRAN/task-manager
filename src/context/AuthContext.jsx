import { createContext, useState, useEffect, useContext } from "react"
import { getUsers, initializeStorage } from "../utils/storage"

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)

    useEffect(() => {
        initializeStorage()

        // Checking for logged in user in localStorage
        const storedUser = localStorage.getItem('currentUser')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
    }, [])

    const login = (username, password) => {
        const users = getUsers()
        const foundUser = users.find(each => each.username === username &&  each.password === password)

        if(foundUser) {
            setUser(foundUser)
            localStorage.setItem('currentUser', JSON.stringify(foundUser))
            return {success: true}
        } else {
            return {success: false, message: 'Invalid username or password'}
        }
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('currentUser')
    }

    return (
        <AuthContext.Provider value={{user, login, logout}}>
        {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
