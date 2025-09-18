import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [
        { id: 1, title: 'Desain UI Dashboard', status: 'completed', priority: 'high' },
        { id: 2, title: 'Setup Redux', status: 'in-progress', priority: 'medium' },
        { id: 3, title: 'Implementasi GSAP', status: 'todo', priority: 'low' },
    ],
};

const taskSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        addTask: (state, action) => {
            state.items.push(action.payload);
        },
        deleteTask: (state, action) => {
            state.items = state.items.filter(task => task.id !== action.payload);
        },
        updateTask: (state, action) => {
            const index = state.items.findIndex(t => t.id === action.payload.id);
            if (index !== -1) state.items[index] = action.payload;
        },
    },
});

export const { addTask, deleteTask, updateTask } = taskSlice.actions;
export default taskSlice.reducer;