import { useState } from 'react'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {
  const [editTodo, setEditTodo] = useState(null)

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">
        Redux Toolkit Todo App
      </h1>

      <AddTodo
        editTodo={editTodo}
        setEditTodo={setEditTodo}
      />

      <Todos
        setEditTodo={setEditTodo}
      />
    </div>
  )
}

export default App