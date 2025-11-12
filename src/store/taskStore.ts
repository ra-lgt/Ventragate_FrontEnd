import { create } from 'zustand';
import type { Task } from '../lib/type';

interface TaskStore {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  toggleStatus: (id: string) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  setTasks: (tasks) => set({ tasks }), 
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter(t => t.id !== id) })),
  toggleStatus: (id) => set((state) => ({
    tasks: state.tasks.map(t => t._id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t)
  })),
}));
