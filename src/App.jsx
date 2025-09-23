import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

function App() {
  const [todoList, setTodoList] = useState([])
  const [currentText, setCurrentText] = useState('')

  const updateCurrentText = (e) => {
    setCurrentText(e.target.value)
  }

  const addTask = (e) => {
    if ((e.key === 'Enter' || e.type === 'click') && currentText !== "") {
      setTodoList(prev => [...prev, currentText])
      setCurrentText('')
    }

  }

  const deleteTask = (i) => {
    setTodoList(prev => prev.filter((_, index) => index !== i))
  }

  const deleteAll = () => {
    setTodoList([])
  }

  return (
    <div className='container'>
      <div className="row g-1 my-3">
        <div className="col-9">
          <input type="text"
            className='form-control'
            onChange={updateCurrentText}
            onKeyDown={addTask}
            value={currentText}
          />
        </div>

        <div className="col-2">
          <button className='w-100 btn btn-success'
            onClick={addTask}>
            Add Task
          </button>
        </div>

        <div className="col-1">
          <button
            className='w-100 btn btn-danger'
            onClick={deleteAll}>
            X
          </button>
        </div>
      </div>

      <div className='row g-1'>
        {todoList.map((e, i) => (
          <React.Fragment key={i}>
            <div className="col-11">
              <span className='form-control'>
                {e}
              </span>
            </div>

            <div className="col-1">
              <button
              className='w-100 btn btn-danger'
                onClick={() => deleteTask(i)}>
                X
              </button>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default App
