import React, { useState } from 'react'

const Todo = () => {
    const [input, setInput] = useState("");
    const [todo, setTodo] = useState([]);

    const addTask = () => {

        const tasks = {
            id: todo.length + 1,
            text: input,
            completed: false
        }

        setTodo((prev) => [...prev, tasks]);
        setInput("");
    }

    const deleteTask=(id)=>{
        setTodo(todo.filter(t=>t.id!==id));
    }

    return (
        <>
            <div className="todo-container">
                <div className="todo">
                    <input type="text" placeholder='enter task todo' value={input} onChange={(event) => { setInput(event.target.value) }} />
                    <button onClick={() => addTask()} >Add</button>
                </div>
                <div className="display">
                    {
                        todo.map((t) => {
                            return <li key={t.id}>
                                <span>
                                    {t.text}
                                </span>
                                <button onClick={()=>deleteTask(t.id)}>delete</button>
                            </li>
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default Todo