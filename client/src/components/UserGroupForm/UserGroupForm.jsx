import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createUserGroup } from '../../stores/actions/user-group-actions'

const UserGroupForm = () => {
  const [name, setName] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleCreate = async () => {
    const action = await createUserGroup({ name })
    dispatch(action)
    navigate('/user-groups')
  }

  return (
    <div>
      <h1>User Group Form</h1>
      <input
        type='text'
        placeholder='name'
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={handleCreate}>
        Create
      </button>
    </div>
  )
}

export default UserGroupForm
