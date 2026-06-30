import { useDispatch, useSelector } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'

function Todos({ setEditTodo }) {
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  return (
    <ul className="mt-5">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex justify-between bg-zinc-800 p-3 rounded mt-2"
        >
          <span className="text-white">{todo.text}</span>

          <div className="flex gap-2">
            <button
              onClick={() => setEditTodo(todo)}
              className="bg-blue-500 px-3 py-1 rounded text-white"
            >
              Edit
            </button>

            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              className="bg-red-500 px-3 py-1 rounded text-white"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default Todos