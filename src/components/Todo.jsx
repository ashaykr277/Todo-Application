import React, { useState } from 'react'

const Todo = () => {
    const [input, setInput] = useState("");
    const [todo, setTodo] = useState([]);

    const addTask = () => {

        const tasks={
            id:todo.length+1,
            text:input, 
            completed:false
        }

        setTodo((prev)=>[...prev, tasks]);
        setInput("");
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
                        todo.map((t)=>{
                            return <li key={t.id}>{t.text}</li>
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default Todo