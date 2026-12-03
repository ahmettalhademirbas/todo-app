import { useState } from "react";

export default function TodoItem({ todo, onDelete, onUpdate, onToggle }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(todo.text)

    const handleSave = () => {
        if (!editText.trim()) return
        onUpdate(todo.id, editText.trim())
        setIsEditing(false)
    }

    const handleCancel = () => {
        setEditText(todo.text)
        setIsEditing(false)
    }

    return (
        <li className="flex items-center justify-between gap-2 bg-white p-3 rounded-lg shadow">
            {isEditing ? (
                <>
                    <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-2 py-1"
                    />
                    <button onClick={handleSave} className="text-green-600 font-medium">
                        Kaydet
                    </button>
                    <button onClick={handleCancel} className="text-gray-500">
                        İptal
                    </button>
                </>
            ) : (
                <>
                    <span
                        onClick={() => onToggle(todo.id)}
                        className={`flex-1 cursor-pointer ${todo.done ? 'line-through text-gray-400' : ''
                            }`}
                    >
                        {todo.text}
                    </span>
                    <button onClick={() => setIsEditing(true)} className="text-blue-600">
                        Düzenle
                    </button>
                    <button onClick={() => onDelete(todo.id)} className="text-red-600">
                        Sil
                    </button>
                </>
            )}
        </li>
    )
}