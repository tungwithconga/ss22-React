import React, { useState } from "react"
import { Pencil, Trash2 } from "lucide-react"

interface Todo {
  id: number
  text: string
  completed: boolean
}

export default function DemoHKT2() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Quét nhà", completed: false },
    { id: 2, text: "Giặt quần áo", completed: true },
  ])
  const [inputValue, setInputValue] = useState("")
  const [showError, setShowError] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editValue, setEditValue] = useState("")

  const addTodo = () => {
    if (inputValue.trim() === "") {
      setShowError(true)
      return
    }
    setShowError(false)
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    }
    setTodos([...todos, newTodo])
    setInputValue("")
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const startEdit = (id: number, text: string) => {
    setEditingId(id)
    setEditValue(text)
  }

  const saveEdit = (id: number) => {
    if (editValue.trim() !== "") {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text: editValue.trim() } : todo
        )
      )
    }
    setEditingId(null)
    setEditValue("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditValue("")
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const totalCount = todos.length

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") addTodo()
  }

  const handleEditKeyDown = (e: React.KeyboardEvent, id: number) => {
    if (e.key === "Enter") saveEdit(id)
    else if (e.key === "Escape") cancelEdit()
  }

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-center text-gray-800 mb-4">
        Danh sách công việc
      </h2>

      {}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Nhập công việc..."
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            if (showError && e.target.value.trim() !== "") {
              setShowError(false)
            }
          }}
          onKeyDown={handleKeyDown}
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-lg"
        >
          Thêm
        </button>
      </div>

      {showError && (
        <p className="text-red-500 text-sm mt-1">
          Vui lòng nhập tên công việc!
        </p>
      )}

      {}
      <div className="mt-4 space-y-2">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="h-4 w-4"
            />

            {editingId === todo.id ? (
              <input
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => handleEditKeyDown(e, todo.id)}
                onBlur={() => saveEdit(todo.id)}
                autoFocus
                className="flex-1 border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            ) : (
              <span
                className={`flex-1 ${
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(todo.id, todo.text)}
                className="text-blue-500 hover:text-blue-600"
              >
                <Pencil size={18} />
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-600"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {}
      {totalCount > 0 && (
        <div className="text-center text-green-600 font-medium mt-4">
          {completedCount} / {totalCount} công việc đã hoàn thành
        </div>
      )}
    </div>
  )
}
