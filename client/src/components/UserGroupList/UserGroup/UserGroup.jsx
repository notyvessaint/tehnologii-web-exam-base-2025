import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateUserGroup, deleteUserGroup } from '../../../stores/actions/user-group-actions'

const UserGroup = ({ userGroup }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(userGroup.name)
  const dispatch = useDispatch()

  const handleSave = async () => {
    const action = await updateUserGroup(userGroup.id, {
      name
    })
    dispatch(action)
    setIsEditing(false)
  }

  const handleDelete = async () => {
    const action = await deleteUserGroup(userGroup.id)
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
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </td>
              <td>
                {userGroup.enabled ? 'Active' : 'Removed'}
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
              <td>{userGroup.name}</td>
              <td>
                {userGroup.enabled ? 'Active' : 'Removed'}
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

export default UserGroup
