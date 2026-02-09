"use client";

import { useEffect, useState } from "react";
function article() {
   const [todos, setTodos] = useState([]);
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/')
      .then(response => response.json())
      .then(json => setTodos(json))
  })
 
  return (
    <div className='box-body'>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            this is an article page
        </h1>
        <p>
           {todos.map(todo => (
            <div key={todo.id}>
              <h2>{todo.title}</h2>
              <p>completed: {todo.completed ? "yes" : "no"}</p>
            </div>
           ))}
        </p>
    </div>
  )
}

export default article