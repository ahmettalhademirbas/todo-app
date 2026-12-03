import { useState } from "react";

export default function TodoForm({ onAdd }) {
    const [text, setText] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!text.trim()) return
        onAdd(text.trim())
        setText("")
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Yeni görev yaz..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
                Ekle
            </button>
        </form>
    )
}