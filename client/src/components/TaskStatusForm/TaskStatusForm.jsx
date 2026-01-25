import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createTaskStatus } from '../../stores/actions/task-status-actions'

const TaskStatusForm = () => {
  const [label, setLabel] = useState('')
  const [description, setDescription] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleCreate = async () => {
    const action = await createTaskStatus({ label, description, enabled: true })
    dispatch(action)
    navigate('/task-statuses')
  }

  return (
    <div>
      <h1>Task Status Form</h1>
      <input
        type='text'
        placeholder='label'
        value={label}
        onChange={e => setLabel(e.target.value)}
      />
      <input
        type='text'
        placeholder='description'
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button onClick={handleCreate}>
        Create
      </button>
    </div>
  )
}

export default TaskStatusForm
