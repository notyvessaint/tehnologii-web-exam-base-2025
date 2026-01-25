import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createUser } from '../../stores/actions/user-actions'

const UserForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [type, setType] = useState('regular')

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleCreate = async () => {
    const action = await createUser({ email, password, type })
    dispatch(action)
    navigate('/users')
  }

  return (
    <div>
      <h1>User Form</h1>
      <input
        type='text'
        placeholder='email'
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type='password'
        placeholder='password'
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value='regular'>regular</option>
        <option value='admin'>admin</option>
      </select>
      <button onClick={handleCreate}>
        Create
      </button>
    </div>
  )
}

export default UserForm
