import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './App.css'

function App() {
  const [todoList, setTodoList] = useState([])
  const [currentText, setCurrentText] = useState('')

  const updateCurrentText = (e) => {
    setCurrentText(e.target.value)
  }

  const addTask = (e) => {
      if ((e.key === 'Enter' || e.type === 'click') && currentText !== "") {
        setTodoList(prev => [...prev, currentText])
      }
    
  }

  const deleteTask = (i) => {
    setTodoList(prev => prev.filter((_, index) => index !== i))
  }

  const deleteAll = () => {
    setTodoList([])
  }

  return (
    <div id='container'>
      <input type="text"
        onChange={updateCurrentText}
        onKeyDown={addTask}
      />

      <button onClick={addTask}>Add Task</button>
      <button onClick={deleteAll}>X</button>
      <div id='todo-list'>
        {todoList.map((e, i) => (
          <div key={i}>
            <span>{e}</span>
            <button onClick={() => deleteTask(i)}>X</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
