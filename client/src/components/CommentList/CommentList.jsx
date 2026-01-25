import './CommentList.css'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { getAllComments, deleteComment, updateComment } from '../../stores/actions/comment-actions'

const commentDataSelector = state => state.comment.data
const userIdSelector = state => state.user.data.id

const CommentList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const params = useParams()

  const comments = useSelector(commentDataSelector)
  const userId = useSelector(userIdSelector)

  useEffect(() => {
    if (!userId || !params.pid || !params.tid) {
      return
    }

    const loadComments = async () => {
      const action = await getAllComments(userId, params.pid, params.tid)
      dispatch(action)
    }

    loadComments()
  }, [dispatch, userId, params.pid, params.tid])

  const handleDelete = async (commentId) => {
    const action = await deleteComment(userId, params.pid, params.tid, commentId)
    dispatch(action)
  }

  return (
    <div className='comment-list'>
      <h1>Comment List</h1>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {comments.map(comment => (
            <tr key={comment.id}>
              <td>{comment.title}</td>
              <td>{comment.description}</td>
              <td>
                {comment.permission?.forUser === userId && (
                  <>
                    <button onClick={() => navigate(`/projects/${params.pid}/tasks/${params.tid}/comments/${comment.id}/edit`)}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(comment.id)}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className='footer'>
        <button onClick={() => navigate(`/projects/${params.pid}/tasks/${params.tid}/comments/new`)}>
          Add Comment
        </button>
        <button onClick={() => navigate(`/projects/${params.pid}/tasks`)}>
          Back to Tasks
        </button>
      </div>
    </div>
  )
}

export default CommentList
