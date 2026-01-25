import './TaskStatusList.css'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import TaskStatus from './TaskStatus'
import { getAllTaskStatuses } from '../../stores/actions/task-status-actions'
import Paginator from '../Paginator/Paginator'

// selectors
const taskStatusDataSelector = state => state.taskStatus.data
const taskStatusCountSelector = state => state.taskStatus.count

const TaskStatusList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const taskStatuses = useSelector(taskStatusDataSelector)
  const totalRecords = useSelector(taskStatusCountSelector)

  const [pageNumber, setPageNumber] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [filterField, setFilterField] = useState('')
  const [filterValue, setFilterValue] = useState('')
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  useEffect(() => {
    const loadTaskStatuses = async () => {
      const action = await getAllTaskStatuses({
        pageNumber,
        pageSize,
        filterField,
        filterValue,
        sortField,
        sortOrder
      })
      dispatch(action)
    }

    loadTaskStatuses()
  }, [dispatch, pageNumber, pageSize, filterField, filterValue, sortField, sortOrder])

  return (
    <div classLabel='task-status-list'>
      <h1>Task status list</h1>
      <table>
        <thead>
          <tr>
            <th>
              <div>
                Label
              </div>
              <input
                type='text'
                onChange={e => {
                  setFilterValue(e.target.value)
                  setFilterField('label')
                }}
                placeholder='label filter'
              />
              <button
                onClick={() => {
                  setSortField('label')
                  setSortOrder('asc')
                }}
              >
                ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('label')
                  setSortOrder('desc')
                }}
              >
                ⌄
              </button>
            </th>
            <th>
              Enabled
            </th>
            <th>
              <div>
                Description
              </div>
              <input
                type='text'
                onChange={e => {
                  setFilterValue(e.target.value)
                  setFilterField('description')
                }}
                placeholder='description filter'
              />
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
          {
            taskStatuses.map(taskStatus => <TaskStatus key={taskStatus.id} taskStatus={taskStatus} />)
          }
        </tbody>
      </table>
      <Paginator
        onPageChange={pageNumber => setPageNumber(pageNumber)}
        onPageSizeChange={pageSize => setPageSize(pageSize)}
        totalRecords={totalRecords}
      />
      <div classLabel='footer'>
        <button onClick={() => navigate('/task-statuses/new')}>
          Create Task Status
        </button>
      </div>
    </div>
  )
}

export default TaskStatusList
