import { useState } from 'react'
import './App.css'

function TaskInput({ taskText, setTaskText, addTask }) {
  return (
    <div className="box">
      <h2>Task Input</h2>
      <form className="task-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>
    </div>
  )
}

function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <div className="box">
      <h2>Task List</h2>
      {tasks.length === 0 ? (
        <p>No tasks added yet.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div>
                <span className={task.completed ? 'completed' : ''}>{task.text}</span>
                <p>{task.completed ? 'Completed' : 'Pending'}</p>
              </div>

              <div className="actions">
                <button type="button" onClick={() => toggleTask(task.id)}>
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button type="button" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function App() {
  const [taskText, setTaskText] = useState('')
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete React assignment', completed: true },
    { id: 2, text: 'Study useState hook', completed: false },
  ])

  const addTask = (event) => {
    event.preventDefault()

    const trimmedTask = taskText.trim()
    if (!trimmedTask) return

    const newTask = {
      id: Date.now(),
      text: trimmedTask,
      completed: false,
    }

    setTasks([...tasks, newTask])
    setTaskText('')
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <div className="container">
      <h1>Task Manager with Completion Tracking</h1>

      <TaskInput taskText={taskText} setTaskText={setTaskText} addTask={addTask} />

      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </div>
  )
}

export default App
