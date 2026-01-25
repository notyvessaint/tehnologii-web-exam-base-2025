import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateUser, deleteUser } from '../../../stores/actions/user-admin-actions'

const User = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [email, setEmail] = useState(user.email)
  const [password, setPassword] = useState('')
  const [type, setType] = useState(user.type)
  const dispatch = useDispatch()

  const handleSave = async () => {
    const action = await updateUser(user.id, {
      email,
      password,
      type
    })
    dispatch(action)
    setIsEditing(false)
  }

  const handleDelete = async () => {
    const action = await deleteUser(user.id)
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
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </td>
              <td>
                {user.enabled ? 'Active' : 'Removed'}
              </td>
              <td>
                <input
                  type='password'
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </td>
              <td>
                <input
                  type='text'
                  value={type}
                  onChange={e => setType(e.target.value)}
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
              <td>{user.email}</td>
              <td>
                {user.enabled ? 'Active' : 'Removed'}
              </td>
              <td>
                Secret
              </td>
              <td>
                {user.type}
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

export default User
