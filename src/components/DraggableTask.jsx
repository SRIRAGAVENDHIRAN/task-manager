import { use } from "react"
import { useDrag } from "react-dnd"

const DraggableTask = ({ task }) => {
    // Setup drag functionality
    const [{isDragging}, drag] = useDrag(() => ({
        type: 'TASK',
        item: { id: task.id },
        collect: (monitor) => ({
            isDragging: !!monitor.isDragging()
        })
    }))

    return (
        <div ref={drag}
            className={`mb-3 p-4 bg-white rounded shadow border cursor-grab active:cursor-grabbing ${isDragging ? 'opacity-50': 'opacity-100'} `}
        > 
            <h4 className="font-bold text-gray-800">{task.title}</h4>
            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
            <div className="flex justify-between items-center text-xs">
                <span className="bg-gray-100 px-2 py-1 rounded text-gray-600">
                    Assigned to: <strong>{task.assignee}</strong>
                </span>
                <span className={`px-2 py-1 rounded ${
                    task.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                    {task.status}
                </span>
            </div>
        </div>
    )
}

export default DraggableTask