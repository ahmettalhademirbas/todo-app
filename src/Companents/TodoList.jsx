import TodoItem from "./TodoItem"

export default function TodoList({ todos, onDelete, onUpdate, onToggle }) {
    if (todos.length === 0) {
        return <p className="text-gray-500 text-center">Henüz görev yok.</p>
    }

    return (
        <ul className="space-y-2">
            {todos.map((todo) => (
                <TodoItem key={todo.id}
                    todo={todo}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                    onToggle={onToggle}
                />
            ))}
        </ul>
    )
}