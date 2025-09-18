// src/features/tasks/TaskList.jsx
import { useSelector } from 'react-redux';
import { useState } from 'react';
import TaskCard from '../../components/ui/TaskCard';
import AddTaskModal from '../../components/ui/AddTaskModal';

export default function TaskList() {
    const tasks = useSelector(state => state.tasks.items);
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="ml-64 pt-16 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">Daftar Tugas</h2>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                    >
                        + Tambah Tugas
                    </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {tasks.map(task => (
                        <TaskCard key={task.id} task={task} />
                    ))}
                </div>

                <AddTaskModal isOpen={showModal} onClose={() => setShowModal(false)} />
            </div>
        </div>
    );
}