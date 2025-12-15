import {useState, useEffect} from 'react'
import {useAuth} from '../context/AuthContext'
import {getTasks, updateTaskStatus} from '../utils/storage'

const UserDashboard = () => {
    const {user, logout} = useAuth()
    const [tasks, setTasks] = useState([])

    useEffect(() => {
        // Getting all tasks
        const allTasks = getTasks()

        // Filtering tasks assigned to the logged-in user
        const userTasks = allTasks.filter(task => {
            if(!task) return false
            const taskOwner = task.assignedTo 
            return taskOwner === user.username
        })
        setTasks(userTasks)
    }, [user])

    const handleComplete = taskId => {
        // Update task status to 'Completed'
        const updatedList = updateTaskStatus(taskId, 'Completed')

        // UI update
        // Filter tasks assigned to the user again
        if(user) {
            const userTasks = updatedList.filter(task => {
                if(!task) return false
                const taskOwner = task.assignedTo 
                return taskOwner === user.username
            })
            setTasks(userTasks)
        }
    }

    if(!user) {
        return <p>Loading...</p>
    }

    return (
        <div className='min-h-screen bg-blue-100 p-6'>
            <div className='max-w-4xl mx-auto'>
                {/* Header */}
                <div className='flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow-sm'>
                    <div>
                        <h1 className='text-2xl font-bold text-gray-800'>My Tasks</h1>
                        <p className='text-gray-500 text-sm'>Logged in as: {user.username}</p>
                    </div>
                    <button 
                    onClick={logout}
                    className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700 transition'>
                        Logout
                    </button>
                </div>

                {/* Task List */}
                <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3 bg-gray-50'>
                    {tasks.length === 0 ? (
                        <p className='col-span-full text-center text-gray-500 py-10'>
                            No tasks assigned to you.
                        </p>
                    ) : (
                        tasks.map(task => (
                            <div key={task.id} className={`p-4 rounded-lg border shadow-sm transition-all ${task.status === 'Completed' ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}>
                                <div className='flex justify-between items-start mb-2'>
                                    <h3 className='font-bold text-gray-800'>{task.title}</h3>
                                    <span className={`text-xs px-2 py-1 rounded-full ${task.status === 'Completed' ? 'bg-green-200 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {task.status}
                                    </span>
                                </div>
                                <p className='text-gray-600 text-sm mb-4'>{task.description}</p>

                                {task.status !== 'Completed' && (
                                    <button onClick={() => handleComplete(task.id)} className='w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded text-sm font-medium transition'>
                                        Mark as Completed
                                    </button>
                                )}

                                {task.status === 'Completed' && (
                                    <div className='text-center text-green-600 text-sm font-medium py-2'>
                                        👌 Completed
                                    </div>
                                )}
                            </div>
                            
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default UserDashboard