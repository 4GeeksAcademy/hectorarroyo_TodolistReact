import React, { useState } from "react";


export const Todolist = () => {
    const [tarea, setTarea] = useState("")
    const [lista, setLista] = useState([])

    const agregar = (e) => setTarea(e.target.value)

    const agregarALaLista = (e) => {
        if (e.key === "Enter") {
            if (tarea.trim() === "") return
            setLista([...lista, tarea])
            setTarea("")
        }
    }

    const eliminarTarea = (paramIndex) => {
        setLista(lista.filter((_, index) => index !== paramIndex))
    }

    return (
        <div className="todo-app">
            <h1 className="todo-title">todos</h1>
            <div className="paper">
                <input
                    type="text"
                    className="todo-input"
                    placeholder=""
                    value={tarea}
                    onChange={agregar}
                    onKeyDown={agregarALaLista}
                />
                <ul className="todo-list">
                    {lista.map((item, index) => (
                        <li key={index} className="todo-item">
                            <span>{item}</span>
                            <button className="delete-btn" onClick={() => eliminarTarea(index)}>✕</button>
                        </li>
                    ))}
                </ul>
                <div className="todo-footer">{lista.length} item left</div>
            </div>
        </div>
    )
}