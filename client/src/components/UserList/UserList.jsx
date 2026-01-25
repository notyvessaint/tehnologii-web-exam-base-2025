import './UserList.css'
import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import User from './User'
import { getAllUsers } from '../../stores/actions/user-admin-actions'

// selectors
const userDataSelector = state => state.userAdmin.data
const userCountSelector = state => state.userAdmin.count

const UserList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const users = useSelector(userDataSelector)
  const totalRecords = useSelector(userCountSelector)

  useEffect(() => {
    const loadUsers = async () => {
      const action = await getAllUsers()
      dispatch(action)
    }

    loadUsers()
  }, [dispatch])

  return (
    <div className='user-list'>
      <h1>User list</h1>
      <table>
        <thead>
          <tr>
            <th>
              Email
            </th>
            <th>
              Enabled
            </th>
            <th>
              Password
            </th>
            <th>
              Type
            </th>
          </tr>
        </thead>
        <tbody>
          {
            users.map(user => <User key={user.id} user={user} />)
          }
        </tbody>
      </table>
      <div className='footer'>
        <button onClick={() => navigate('/users/new')}>
          Create User
        </button>
      </div>
    </div>
  )
}

export default UserList
