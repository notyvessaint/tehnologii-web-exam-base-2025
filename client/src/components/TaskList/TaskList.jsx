import './TaskList.css'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import Task from './Task'
import { getAllTasks } from '../../stores/actions/task-actions'
// REACT
import Paginator from '../Paginator/Paginator'

// selectors
const taskDataSelector = state => state.task.data
const userIdSelector = state => state.user.data.id
// REACT
const taskCountSelector = state => state.task.count

const TaskList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const params = useParams()

  const tasks = useSelector(taskDataSelector)
  const userId = useSelector(userIdSelector)
  // REACT
  const totalRecords = useSelector(taskCountSelector)

  const [pageNumber, setPageNumber] = useState(0)
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => {
    if (!userId || !params.pid) {
      return
    }

    const loadTasks = async () => {
      const action = await getAllTasks(userId, params.pid, {
        pageNumber,
        pageSize
      })
      dispatch(action)
    }

    loadTasks()
    // REACT
  }, [dispatch, userId, params.pid, pageNumber, pageSize])

  const openTasks = tasks.filter((task) => task.status === "open").length;
  const closedTasks = tasks.filter((task) => task.status === "closed").length;
  const totalTasks = tasks.length;

  return (
    <div className='task-list'>
      <h1>Task list</h1>
      {/* Simple */}
      <div>
        <div>
          <p>
            Open Tasks: {openTasks}
          </p>
        </div>
        <div>
          <p>
            Closed Tasks: {closedTasks}
          </p>
        </div>
        <div>
          <p id="totalCount">
            Total Tasks: {totalTasks}
          </p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>
              Name
            </th>
            <th>
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <Task key={task.id} task={task} />
          ))}
        </tbody>
      </table>
      {/* REACT */}
      <Paginator
        onPageChange={pageNumber => setPageNumber(pageNumber)}
        onPageSizeChange={pageSize => setPageSize(pageSize)}
        totalRecords={totalRecords}
      />
      <div className='footer'>
        <button onClick={() => navigate(`/projects/${params.pid}/tasks/new`)}>
          Create Task
        </button>
      </div>
    </div>
  )
}

export default TaskList
