import { create } from "zustand";
import type { Task } from "../type/task";

interface TaskStore {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  updateStatus: (id: string) => void;
  updateTask: (id: string, updatedData: Partial<Task>) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],

  setTasks: (tasks) => set({ tasks }),

  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, task],
  })),

  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter((t) => t.id !== id),
  })),

  updateStatus: (id) => set((state) => ({
    tasks: state.tasks.map((t) =>
      t.id === id
        ? { ...t, status: t.status === "pending" ? "completed" : "pending" }
        : t
    ),
  })),

  updateTask: (id, updatedData) => set((state) => ({
    tasks: state.tasks.map((t) =>
      t.id === id
        ? { ...t, ...updatedData }
        : t
    ),
  })),
}));
