import { useState, useEffect } from "react";
import TodoForm from "../Companents/TodoForm";
import TodoList from "../Companents/TodoList";

export default function Home() {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem("todos")
        return saved ? JSON.parse(saved) : []
    })


    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos))
    }, [todos])

    const addTodo = (text) => {
        setTodos([...todos, { id: Date.now(), text, done: false }])
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id))
    }

    const updateTodo = (id, newText) => {
        setTodos(todos.map((todo) =>
            todo.id === id ? { ...todo, text: newText } : todo
        ))
    }

    const toggleTodo = (id) => {
        setTodos(todos.map((todo) =>
            todo.id === id ? { ...todo, done: !todo.done } : todo))
    }

    return (
        <div className="max-w-md mx-auto p-6">
            <h1 className="text-3xl font-bold text-blue-600 mb-6">Görevlerim</h1>
            <TodoForm onAdd={addTodo} />
            <TodoList
                todos={todos}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
                onToggle={toggleTodo}
            />
        </div>
    )
}