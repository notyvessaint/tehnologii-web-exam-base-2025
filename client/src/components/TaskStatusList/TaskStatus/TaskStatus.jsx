import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateTaskStatus, deleteTaskStatus } from '../../../stores/actions/task-status-actions'

const TaskStatus = ({ taskStatus }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [label, setLabel] = useState(taskStatus.label)
  const [description, setDescription] = useState(taskStatus.description)
  const dispatch = useDispatch()

  const handleSave = async () => {
    const action = await updateTaskStatus(taskStatus.id, {
      label,
      description
    })
    dispatch(action)
    setIsEditing(false)
  }

  const handleDelete = async () => {
    const action = await deleteTaskStatus(taskStatus.id)
    dispatch(action)
  }

  return (
    <tr>
      {
        isEditing
          ? (
            <>
              <td>
                <input
                  type='text'
                  value={label}
                  onChange={e => setLabel(e.target.value)}
                />
              </td>
              <td>
                {taskStatus.enabled ? 'Active' : 'Removed'}
              </td>
              <td>
                <input
                  type='text'
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </td>
              <td>
                <button onClick={() => setIsEditing(false)}>Cancel</button>
                <button onClick={handleSave}>
                  Save
                </button>
              </td>
            </>
            )
          : (
            <>
              <td>{taskStatus.label}</td>
              <td>
                {taskStatus.enabled ? 'Active' : 'Removed'}
              </td>
              <td>
                {taskStatus.description}
              </td>
              <td>
                <button onClick={() => setIsEditing(true)}>Edit</button>
                <button onClick={handleDelete}>
                  Delete
                </button>
              </td>
            </>
          )
      }

    </tr>
  )
}

export default TaskStatus
