import './UserList.css'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import User from './User'
import Paginator from '../Paginator/Paginator'
import { getAllUsers } from '../../stores/actions/user-admin-actions'

const userDataSelector = state => state.userAdmin.data
const userCountSelector = state => state.userAdmin.count

const UserList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const users = useSelector(userDataSelector)
  const totalRecords = useSelector(userCountSelector)

  const [pageNumber, setPageNumber] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [filterField, setFilterField] = useState('')
  const [filterValue, setFilterValue] = useState('')
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  useEffect(() => {
    const loadUsers = async () => {
      const action = await getAllUsers({
        pageNumber,
        pageSize,
        filterField,
        filterValue,
        sortField,
        sortOrder
      })
      dispatch(action)
    }

    loadUsers()
  }, [dispatch, pageNumber, pageSize, filterField, filterValue, sortField, sortOrder])

  return (
    <div className='user-list'>
      <h1>User list</h1>
      <table>
        <thead>
          <tr>
            <th>
              <div>Email</div>
              <input
                type='text'
                onChange={e => {
                  setFilterValue(e.target.value)
                  setFilterField('email')
                }}
                placeholder='email filter'
              />
              <button
                onClick={() => {
                  setSortField('email')
                  setSortOrder('asc')
                }}
              >
                ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('email')
                  setSortOrder('desc')
                }}
              >
                ⌄
              </button>
            </th>
            <th>Enabled</th>
            <th>Password</th>
            <th>
              <div>Type</div>
              <input
                type='text'
                onChange={e => {
                  setFilterValue(e.target.value)
                  setFilterField('type')
                }}
                placeholder='type filter'
              />
              <button
                onClick={() => {
                  setSortField('type')
                  setSortOrder('asc')
                }}
              >
                ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('type')
                  setSortOrder('desc')
                }}
              >
                ⌄
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => <User key={user.id} user={user} />)}
        </tbody>
      </table>
      <Paginator
        onPageChange={pageNumber => setPageNumber(pageNumber)}
        onPageSizeChange={pageSize => setPageSize(pageSize)}
        totalRecords={totalRecords}
      />
      <div className='footer'>
        <button onClick={() => navigate('/users/new')}>
          Create User
        </button>
      </div>
    </div>
  )
}

export default UserList
