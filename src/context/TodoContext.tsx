import { createContext } from "react";
import type { todo } from "../types/todo";


export interface TodoContextType {
    todos: todo[];
    createTodo: (text: string) => void;
    updateTodo: (id: number, text:string) => void;
    deleteTodo: (id: number) => void;
    toggleComplete: (id:number) => void
    loading: boolean;
}

export const TodoContext = createContext<TodoContextType | undefined>(undefined);