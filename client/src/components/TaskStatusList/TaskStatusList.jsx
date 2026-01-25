import './TaskStatusList.css'
import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import TaskStatus from './TaskStatus'
import { getAllTaskStatuses } from '../../stores/actions/task-status-actions'

const taskStatusDataSelector = state => state.taskStatus.data
const taskStatusCountSelector = state => state.taskStatus.count

const TaskStatusList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const taskStatuses = useSelector(taskStatusDataSelector)
  const totalRecords = useSelector(taskStatusCountSelector)

  useEffect(() => {
    const loadTaskStatuses = async () => {
      const action = await getAllTaskStatuses()
      dispatch(action)
    }

    loadTaskStatuses()
  }, [dispatch])

  return (
    <div className='task-status-list'>
      <h1>Task Status List</h1>
      <table>
        <thead>
          <tr>
            <th>Label</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {taskStatuses.map(taskStatus => (
            <TaskStatus key={taskStatus.id} taskStatus={taskStatus} />
          ))}
        </tbody>
      </table>
      <div className='footer'>
        <button onClick={() => navigate('/task-statuses/new')}>
          Create Task Status
        </button>
      </div>
    </div>
  )
}

export default TaskStatusList
