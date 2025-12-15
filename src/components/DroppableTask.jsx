import { useDrop } from "react-dnd"

const DroppableTask = ({ user, tasks, onDropTask }) => {
    // Setup drop functionality
    const [{isOver}, drop] = useDrop(() => ({
        accept: 'TASK',
        drop: item => onDropTask(item.id, user.username),
        collect: (monitor) => ({
            isOver: !!monitor.isOver()
        })
    }))

    return (
        <div
            ref={drop}
            className={`p-4 rounded-lg border-2 transition-colors min-h-[200px] ${
                isOver ? 'bg-blue-50 border-blue-400' : 'bg-gray-50 border-gray-200'
            }`}
        >
            <h3 className="font-bold text-lg mb-4 text-center text-gray-700 border-b pb-2">
                {user.username}
            </h3>
            
            {/* Show tasks currently assigned to this user */}
            <div className="space-y-2">
                {tasks.length === 0 ? (
                <p className="text-center text-gray-400 text-sm italic">No tasks assigned</p>
                ) : (
                tasks.map(task => (
                    <div key={task.id} className="text-sm bg-white p-2 rounded shadow-sm border-l-4 border-blue-400">
                    {task.title}
                    </div>
                ))
                )}
            </div>
        </div>
    )
}

export default DroppableTask