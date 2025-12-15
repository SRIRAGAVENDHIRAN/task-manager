import { useState, useEffect, use } from "react"
import {v4 as uuidv4} from 'uuid'
import {getUsers, addTask} from '../utils/storage'

const CreateTask = () => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [assignedTo, setAssignedTo] = useState('')
    const [users, setUsers] = useState([])

    useEffect(() => {
        // Fetch users for assignment
        const fetchUsers = getUsers()
        // filter out admin users
        const regularUsers = fetchUsers.filter(user => user.role !== 'admin')
        setUsers(regularUsers)

        // Setting assignedTo to first regular user
        if(regularUsers.length > 0) {
            setAssignedTo(regularUsers[0].username)
        }
    }, [])

    const handleSubmit = e => {
        e.preventDefault()

        if(!title || !description || !assignedTo) {
            return alert('Please fill all required fields')
        }

        const newTask = {
            id: uuidv4(), title, description, assignedTo, status: 'pending' // default status
        }

        addTask(newTask)

        setTitle('')
        setDescription('')
        alert('Task created successfully!')

        
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-xl font-bold mb-4 text-gray-600">Create New Task</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-600">Task Name</label>
                    <input
                        type="text"
                        value={title}
                        className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:outline-none"
                        onChange={e => setTitle(e.target.value)}
                        placeholder="e.g., Fix Login Issue"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-600">Task Description</label>
                    <textarea
                        type="text"
                        value={description}
                        className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:outline-none"
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Elaborate on the task details"
                    ></textarea>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Assign To</label>
                    <select
                    className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:outline-none"
                    value={assignedTo}
                    onChange={e => setAssignedTo(e.target.value)}
                    >
                        {users.map(user => (
                            <option
                                key={user.id} value={user.username}
                            >
                                {user.username}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition">
                        Create Task
                </button>
            </form>
        </div>
    )
}

export default CreateTask