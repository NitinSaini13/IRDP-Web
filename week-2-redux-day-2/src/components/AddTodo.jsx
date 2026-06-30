import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo, updateTodo } from '../features/todo/todoSlice'

function AddTodo({ editTodo, setEditTodo }) {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()

  useEffect(() => {
    if (editTodo) {
      setInput(editTodo.text)
    }
  }, [editTodo])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!input.trim()) return

    if (editTodo) {
      dispatch(
        updateTodo({
          id: editTodo.id,
          text: input
        })
      )

      setEditTodo(null)
    } else {
      dispatch(addTodo(input))
    }

    setInput('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mt-5">
      <input
        type="text"
        placeholder="Enter Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="bg-gray-700 text-white px-3 py-2 rounded w-80"
      />

      <button
        type="submit"
        className="bg-indigo-500 px-4 py-2 rounded text-white"
      >
        {editTodo ? "Update Todo" : "Add Todo"}
      </button>
    </form>
  )
}

export default AddTodo