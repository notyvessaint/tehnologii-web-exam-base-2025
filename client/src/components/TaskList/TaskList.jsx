import './TaskList.css'
import React, { useEffect, useState, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import Task from './Task'
import { getAllTasks } from '../../stores/actions/task-actions'
// import Paginator from '../Paginator/Paginator'

// Javascript
function isDeepEqual(obj1, obj2) {
  if (typeof obj1 !== 'object' || obj1 === null || Array.isArray(obj1)) {
    throw new Error('First input should be an object')
  }

  if (typeof obj2 !== 'object' || obj2 === null || Array.isArray(obj2)) {
    throw new Error('Second input should be an object')
  }

  const compare = (a, b) => {
    if (a === b) return true
    if (typeof a !== typeof b || a === null || b === null) return false

    if (Array.isArray(a)) {
      if (!Array.isArray(b) || a.length !== b.length) return false
      for (let i = 0; i < a.length; i++) {
        if (!compare(a[i], b[i])) return false
      }
      return true
    }

    if (typeof a === 'object') {
      const keysA = Object.keys(a)
      const keysB = Object.keys(b)

      if (keysA.length !== keysB.length) return false

      for (const key of keysA) {
        if (!keysB.includes(key)) return false
        if (!compare(a[key], b[key])) return false
      }

      return true
    }

    return a === b
  }

  return compare(obj1, obj2)
}

// selectors
const taskDataSelector = state => state.task.data
const userIdSelector = state => state.user.data.id

const TaskList = () => {
  
  // Simple
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  // React
  const [selectedTasks, setSelectedTasks] = useState(new Set())

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const params = useParams()

  const tasks = useSelector(taskDataSelector)
  const userId = useSelector(userIdSelector)

  const prevTasksRef = useRef(null)

  useEffect(() => {
    if (!userId || !params.pid) {
      return
    }

    const loadTasks = async () => {
      const action = await getAllTasks(userId, params.pid, {
        sortField,
        sortOrder
      })
      dispatch(action)
    }

    loadTasks()
  }, [dispatch, userId, params.pid, sortField, sortOrder])

  // Javascript
  useEffect(() => {
    if (!Array.isArray(tasks)) return

    if (prevTasksRef.current) {
      const same = isDeepEqual(
        { tasks: prevTasksRef.current },
        { tasks }
      )
      console.log('Tasks deep-equal vs previous render?', same)
    }

    prevTasksRef.current = tasks
  }, [tasks])

    // React
    const isSelected = (id) => selectedTasks.has(id)

    const selectTask = (id) => {
      setSelectedTasks(prev => {
        const next = new Set(prev)
        next.add(id)
        return next
      })
    }

    const deselectTask = (id) => {
      setSelectedTasks(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }

    const selectedTasksIds = [...selectedTasks]
      .map(id => tasks.find(t => t.id === id))
      .filter(Boolean)


  return (
    <div className='task-list'>
      <h1>Task list</h1>

      // React
      <div>
        <h2>Selected tasks</h2>

        {selectedTasksIds.length === 0 ? (
          <p>No selected tasks.</p>
        ) : (
          <ul>
            {selectedTasksIds.map(t => (
              <li key={t.id}>
                <span>{t.title}</span>
                <button onClick={() => deselectTask(t.id)}>Deselect</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>
              Name
              // Simple
              <button
                onClick={() => {
                  setSortField('title')
                  setSortOrder('asc')
                }}
              >
              ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('title')
                  setSortOrder('desc')
                }}
              >
              ⌄
              </button>
            </th>
            <th>
              Description
              <button
                onClick={() => {
                  setSortField('description')
                  setSortOrder('asc')
                }}
              >
              ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('description')
                  setSortOrder('desc')
                }}
              >
              ⌄
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <Task
              key={task.id}
              task={task}
              isSelected={isSelected(task.id)}
              onSelect={() => selectTask(task.id)}
              onDeselect={() => deselectTask(task.id)}
            />
          ))}
        </tbody>
      </table>
      <div className='footer'>
        <button onClick={() => navigate(`/projects/${params.pid}/tasks/new`)}>
          Create Task
        </button>
      </div>
    </div>
  )
}

export default TaskList
