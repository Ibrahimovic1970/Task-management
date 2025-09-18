// src/components/ui/TaskCard.jsx
import { useDispatch } from 'react-redux';
import { deleteTask } from '../../features/tasks/tasksSlice';

export default function TaskCard({ task }) {
    const dispatch = useDispatch();

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 p-4">
            <h3 className="font-medium text-gray-800">{task.title}</h3>
            <div className="mt-2 flex items-center justify-between">
                <span
                    className={`text-xs px-2 py-1 rounded-full ${task.status === 'completed'
                            ? 'bg-green-100 text-green-800'
                            : task.status === 'in-progress'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-gray-100 text-gray-800'
                        }`}
                >
                    {task.status}
                </span>
                <span
                    className={`text-xs px-2 py-1 rounded-full ${task.priority === 'high'
                            ? 'bg-red-100 text-red-800'
                            : task.priority === 'medium'
                                ? 'bg-orange-100 text-orange-800'
                                : 'bg-blue-100 text-blue-800'
                        }`}
                >
                    {task.priority}
                </span>
            </div>
            <button
                onClick={() => dispatch(deleteTask(task.id))}
                className="mt-3 text-red-500 text-xs hover:underline transition"
            >
                Hapus
            </button>
        </div>
    );
}