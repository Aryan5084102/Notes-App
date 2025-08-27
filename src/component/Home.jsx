import React, { useState } from 'react'

const Home = () => {
    const [input, setInput] = useState()
    const [todoList, setTodoList] = useState([])

    const handleAddTodos =() =>{
        const item = {
            id: todoList.length + 1,
            text: input.trim(),
            completed: false
        }

        setTodoList((prev) => [...prev, item])
        setInput("")
    }

    const handleDeleteTodo = (id) =>{
        if(input.trim() === "") return;

        const filteredTodo = todoList.filter((f) => f.id !== id)
        setTodoList(filteredTodo)
    }

    const toggleCompleted = (id) =>{
        setTodoList(
            todoList.map(t => {
                if(t.id === id){
                    return {
                        ...t,
                        completed: !t.completed
                    }
                }else{
                    return t
                }
            })
        )
    }

  return (
    <div className='container'>
        <h1 className='title'>Notes App</h1>
        <div className='notes-container'>
            <input 
                className='input-field' 
                type='text' 
                placeholder='Enter Todo'
                value={input}
                onChange={(e)=> setInput(e.target.value)} 
            />
            <button onClick={handleAddTodos} className='add-btn'>Add</button>
            <ul>
                {todoList.map((t) => (
                    <li key={t?.id} className='list'>
                        <input onChange={() => toggleCompleted(t?.id)} type='checkbox'  checked={t?.completed} />
                        <span className={t?.completed ? "strikeThrough" : ""} >{t?.text}</span>
                        <button onClick={() => handleDeleteTodo(t.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    </div>
  )
}

export default Home