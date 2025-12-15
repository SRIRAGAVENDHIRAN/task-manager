import {useState, useEffect, use} from "react"
import { DndProvider } from "react-dnd"
import { HTML5Backend } from "react-dnd-html5-backend"
import { getTasks, getUsers,updateTaskAssignee } from "../utils/storage"
import { useAuth } from "../context/AuthContext"
import CreateTask from "./CreateTask"
import DraggableTask from "./DraggableTask"
import DroppableTask from "./DroppableTask"

const AdminDashboard = () => {
    const {logout, user} = useAuth()
    const [tasks, setTasks] = useState([])
    const [users, setUsers] = useState([])

    const refreshData = () => {
        setTasks(getTasks())
        setUsers(getUsers().filter(u => u.role !== 'admin')) // Exclude admin from droppable users
    }

    useEffect(() => {
        refreshData()
    }, [])

    // Handle drop
    const handleDropTask = (taskId, newAssignee) => {
        updateTaskAssignee(taskId, newAssignee)
        refreshData() // Refresh tasks and users after assignment
    }

    return (
        <DndProvider backend={HTML5Backend}>
            <div className="min-h-screen bg-blue-100 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600">Welcome, {user.username}</span>
                        <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition" onClick={logout}>Logout</button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left Section */}
                    <div className="lg:col-span-1">
                        <CreateTask onTaskAdded={refreshData} />
                    </div>

                    {/* Middle Section */}
                    <div className="lg:col-span-1 bg-white p-4 rounded-lg shadow-md h-fit min-h-[300px]">
                        <h3 className="text-xl font-bold mb-4 text-gray-700">All Tasks (Draggable)</h3>
                        <div className="space-y-3 max-h-[600px] overflow-y-auto">
                            {tasks.map(task => (
                                <DraggableTask key={task.id} task={task} />
                            ))}
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-4 text-gray-700">Assign to Users (Drop here)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {users.map(user => (
                                <DroppableTask
                                    key={user.id}
                                    user={user}
                                    tasks={tasks.filter(task => task.assignedTo === user.username)}
                                    onDropTask={handleDropTask}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </DndProvider>
    )
}

export default AdminDashboard