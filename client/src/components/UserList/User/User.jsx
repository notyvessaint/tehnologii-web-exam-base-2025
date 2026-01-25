import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateUser, deleteUser } from '../../../stores/actions/user-actions'

const User = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [email, setEmail] = useState(user.email)
  const [type, setType] = useState(user.type)
  const [password, setPassword] = useState('')

  const dispatch = useDispatch()

  const handleSave = async () => {
    const updateData = { email, type }
    if (password) {
      updateData.password = password
    }
    const action = await updateUser(user.id, updateData)
    dispatch(action)
    setIsEditing(false)
    setPassword('')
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
                <select value={type} onChange={e => setType(e.target.value)}>
                  <option value='regular'>regular</option>
                  <option value='admin'>admin</option>
                </select>
              </td>
              <td>
                <input
                  type='password'
                  placeholder='leave empty to keep current'
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </td>
              <td>{user.enabled ? 'enabled' : 'disabled'}</td>
              <td>
                <button onClick={() => setIsEditing(false)}>Cancel</button>
                <button onClick={handleSave}>Save</button>
              </td>
            </>
            )
          : (
            <>
              <td>{user.email}</td>
              <td>{user.type}</td>
              <td>{user.enabled ? 'enabled' : 'disabled'}</td>
              <td>
                <button onClick={() => setIsEditing(true)}>Edit</button>
                <button onClick={handleDelete}>Delete</button>
              </td>
            </>
            )
      }
    </tr>
  )
}

export default User
