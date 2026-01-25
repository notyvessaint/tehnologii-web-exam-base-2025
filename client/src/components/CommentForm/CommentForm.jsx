import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { createComment, updateComment, getAllComments } from '../../stores/actions/comment-actions'

const userIdSelector = state => state.user.data.id
const commentDataSelector = state => state.comment.data

const CommentForm = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const params = useParams()
  const userId = useSelector(userIdSelector)
  const comments = useSelector(commentDataSelector)

  const isEdit = params.cid !== 'new'

  useEffect(() => {
    if (isEdit && comments.length > 0) {
      const comment = comments.find(c => c.id === parseInt(params.cid))
      if (comment) {
        setTitle(comment.title)
        setDescription(comment.description)
      }
    }
  }, [isEdit, params.cid, comments])

  useEffect(() => {
    if (isEdit && comments.length === 0) {
      const loadComments = async () => {
        const action = await getAllComments(userId, params.pid, params.tid)
        dispatch(action)
      }
      loadComments()
    }
  }, [isEdit, userId, params.pid, params.tid, comments.length, dispatch])

  const handleSubmit = async () => {
    if (isEdit) {
      const action = await updateComment(userId, params.pid, params.tid, params.cid, { title, description })
      dispatch(action)
    } else {
      const action = await createComment(userId, params.pid, params.tid, { title, description })
      dispatch(action)
    }
    navigate(`/projects/${params.pid}/tasks/${params.tid}/comments`)
  }

  return (
    <div>
      <h1>{isEdit ? 'Edit Comment' : 'Create Comment'}</h1>
      <input
        type='text'
        placeholder='title'
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        type='text'
        placeholder='description'
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button onClick={handleSubmit}>
        {isEdit ? 'Update' : 'Create'}
      </button>
      <button onClick={() => navigate(`/projects/${params.pid}/tasks/${params.tid}/comments`)}>
        Cancel
      </button>
    </div>
  )
}

export default CommentForm
