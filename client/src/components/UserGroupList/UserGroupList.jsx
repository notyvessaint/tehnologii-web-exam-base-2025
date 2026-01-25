import './UserGroupList.css'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import UserGroup from './UserGroup'
import { getAllUserGroups } from '../../stores/actions/user-group-actions'
import Paginator from '../Paginator/Paginator'

// selectors
const userGroupDataSelector = state => state.userGroup.data
const userGroupCountSelector = state => state.userGroup.count

const UserGroupList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const userGroups = useSelector(userGroupDataSelector)
  const totalRecords = useSelector(userGroupCountSelector)

  const [pageNumber, setPageNumber] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [filterField, setFilterField] = useState('')
  const [filterValue, setFilterValue] = useState('')
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  useEffect(() => {
    const loadUserGroups = async () => {
      const action = await getAllUserGroups({
        pageNumber,
        pageSize,
        filterField,
        filterValue,
        sortField,
        sortOrder
      })
      dispatch(action)
    }

    loadUserGroups()
  }, [dispatch, pageNumber, pageSize, filterField, filterValue, sortField, sortOrder])

  return (
    <div className='user-group-list'>
      <h1>User Group list</h1>
      <table>
        <thead>
          <tr>
            <th>
              <div>
                Name
              </div>
              <input
                type='text'
                onChange={e => {
                  setFilterValue(e.target.value)
                  setFilterField('name')
                }}
                placeholder='name filter'
              />
              <button
                onClick={() => {
                  setSortField('name')
                  setSortOrder('asc')
                }}
              >
                ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('name')
                  setSortOrder('desc')
                }}
              >
                ⌄
              </button>
            </th>
            <th>
              Enabled
            </th>
          </tr>
        </thead>
        <tbody>
          {
            userGroups.map(userGroup => <UserGroup key={userGroup.id} userGroup={userGroup} />)
          }
        </tbody>
      </table>
      <Paginator
        onPageChange={pageNumber => setPageNumber(pageNumber)}
        onPageSizeChange={pageSize => setPageSize(pageSize)}
        totalRecords={totalRecords}
      />
      <div className='footer'>
        <button onClick={() => navigate('/user-groups/new')}>
          Create User Group
        </button>
      </div>
    </div>
  )
}

export default UserGroupList
