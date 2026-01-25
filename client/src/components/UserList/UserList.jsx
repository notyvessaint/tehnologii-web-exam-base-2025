import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import User from './User/User'
import { getAllUsers } from '../../stores/actions/user-actions'

const userListDataSelector = state => state.userList.data

const UserList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const users = useSelector(userListDataSelector)

  useEffect(() => {
    const loadUsers = async () => {
      const action = await getAllUsers()
      dispatch(action)
    }
    loadUsers()
  }, [dispatch])

  return (
    <div>
      <h1>User List</h1>
      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <User key={user.id} user={user} />
          ))}
        </tbody>
      </table>
      <div>
        <button onClick={() => navigate('/users/new')}>
          Create User
        </button>
      </div>
    </div>
  )
}

export default UserList
