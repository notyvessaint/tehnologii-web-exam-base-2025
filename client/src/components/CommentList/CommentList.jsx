import './CommentList.css'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import Comment from './Comment'
import { getAllComments } from '../../stores/actions/comment-actions'
import Paginator from '../Paginator/Paginator'

// selectors
const commentDataSelector = state => state.comment.data
const commentCountSelector = state => state.comment.count
const userIdSelector = state => state.user.data.id

const CommentList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const params = useParams()

  const comments = useSelector(commentDataSelector)
  const totalRecords = useSelector(commentCountSelector)
  const userId = useSelector(userIdSelector)

  const [pageNumber, setPageNumber] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [filterField, setFilterField] = useState('')
  const [filterValue, setFilterValue] = useState('')
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  useEffect(() => {
    if (!userId || !params.pid || !params.tid) {
      return
    }

    const loadComments = async () => {
      const action = await getAllComments(userId, params.pid, params.tid, {
        pageNumber,
        pageSize,
        filterField,
        filterValue,
        sortField,
        sortOrder
      })
      dispatch(action)
    }

    loadComments()
  }, [dispatch, userId, params.pid, params.tid, pageNumber, pageSize, filterField, filterValue, sortField, sortOrder])

  return (
    <div className='comment-list'>
      <h1>Comment list</h1>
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
                  setFilterField('title')
                }}
                placeholder='title filter'
              />
              <button
                onClick={() => {
                  setSortField('title')
                  setSortOrder('asc')
                }}
              >
                ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('title')
                  setSortOrder('desc')
                }}
              >
                ⌄
              </button>
            </th>
            <th>
              <div>
                Description
              </div>
              <input
                type='text'
                onChange={e => {
                  setFilterValue(e.target.value)
                  setFilterField('description')
                }}
                placeholder='description filter'
              />
              <button
                onClick={() => {
                  setSortField('description')
                  setSortOrder('asc')
                }}
              >
                ⌃
              </button>
              <button
                onClick={() => {
                  setSortField('description')
                  setSortOrder('desc')
                }}
              >
                ⌄
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {comments.map(comment => (
            <Comment key={comment.id} comment={comment} />
          ))}
        </tbody>
      </table>
      <Paginator
        onPageChange={pageNumber => setPageNumber(pageNumber)}
        onPageSizeChange={pageSize => setPageSize(pageSize)}
        totalRecords={totalRecords}
      />
      <div className='footer'>
        <button onClick={() => navigate(`/projects/${params.pid}/tasks/${params.tid}/comments/new`)}>
          Create Comment
        </button>
      </div>
    </div>
  )
}

export default CommentList
