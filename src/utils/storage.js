export const initializeStorage = () => {
    // Check if 'users' exists in localStorage
    const users = localStorage.getItem('users')

    if (!users) {
        const defaultUsers = [
            {id: 1, username: 'admin', password: 'admin123', role: 'admin'},
            {id: 2, username: 'user1', password: 'user123', role: 'user'},
            {id: 3, username: 'user2', password: 'user123', role: 'user'}
        ]
        localStorage.setItem('users', JSON.stringify(defaultUsers))
    }

    // Check if 'tasks' exists in localStorage
    if(!localStorage.getItem('tasks')) {
        localStorage.setItem('tasks', JSON.stringify([]))
    }
}

export const getUsers = () => {
    const users = localStorage.getItem('users')
    return users ? JSON.parse(users) : []
}

export const getTasks = () => {
    const tasks = localStorage.getItem('tasks')
    if(!tasks) return []
    try {
        const parsedTasks = JSON.parse(tasks)
        return Array.isArray(parsedTasks) ? parsedTasks.filter(t => t !== null) : []
    } catch (error) {
        return []
    }
}

export const addTask = task => {
    const tasks = getTasks()
    tasks.push(task)
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

export const updateTaskStatus = (taskId, newStatus) => {
    const tasks = getTasks()
    const updatedTasks = tasks.map(eachTask => {
        // Handle potential null entries
        if(!eachTask) return null 
        
        return eachTask.id === taskId ? {...eachTask, status: newStatus} : eachTask
    }).filter(t => t !== null) // Remove null entries

    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    return updatedTasks
}

export const updateTaskAssignee = (taskId, newAssignee) => {
    const tasks = getTasks()
    const updatedTasks = tasks.map(eachTask => {
        // Handle potential null entries
        if(!eachTask) return null

        return eachTask.id === taskId ? {...eachTask, assignedTo: newAssignee} : eachTask
    }).filter(t => t !== null) // Remove null entries

    localStorage.setItem('tasks', JSON.stringify(updatedTasks))
    return updatedTasks
}