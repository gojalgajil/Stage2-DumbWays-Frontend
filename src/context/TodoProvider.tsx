import { useState } from "react";
import { TodoContext } from "./TodoContext";
import type { todo } from "../types/todo";

export const TodoProvider = ({ children } : {children: React.ReactNode}) => {
    const [todos, setTodos] = useState<todo[]>([]);
    const [loading, setLoading] = useState(false);
    const [idCounter, setIdCounter] = useState(1);

    const createTodo = (text:string) => {
        setLoading(true);
        const newtodo:todo = {id: idCounter, text, completed: false };
        setTodos((prev) => [newtodo, ...prev])
        setIdCounter((prev) => prev + 1)
        setTimeout(() => {
            setLoading(false)}, 500);
    }

    const updateTodo = (id: number, text: string) => {
        setLoading(true);
        setTodos((prev) => prev.map((todo) => (todo.id == id ? {...todo, text} : todo)));
        setTimeout(() => { setLoading(false)}, 500);
    }

    const deleteTodo = (id: number) => {
        setLoading(true);
        setTodos((prev) => prev.filter((todo) => todo.id !== id))
        setTimeout(() => { setLoading(false)}, 500);
    }

    const toggleComplete = (id: number) => {
        setTodos((prev) => 
            prev.map((todo) => (todo.id == id ? {...todo, completed: !todo.completed} : todo))    

        );
    }

    return(
        <TodoContext.Provider value={{todos, createTodo, updateTodo, deleteTodo, toggleComplete, loading}}>
            {children}
        </TodoContext.Provider>
    );
}