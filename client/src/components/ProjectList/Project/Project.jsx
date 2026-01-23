import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { updateProject, deleteProject } from '../../../stores/actions/project-actions'
import permission from '../../../../../server/models/permission.mjs'

// selectors
const userIdSelector = state => state.user.data.id

const Project = ({ project, onOpenShare }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(project.name)
  const [description, setDescription] = useState(project.description)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const userId = useSelector(userIdSelector)

  // Simple
  const isOwner = project.userId === userId
  const isShared = !isOwner && !!project.permission
  const rights = project.permission?.rights || []

  const handleSave = async () => {
    const action = await updateProject(userId, project.id, {
      name,
      description
    })
    dispatch(action)
    setIsEditing(false)
  }

  const handleDelete = async () => {
    const action = await deleteProject(userId, project.id)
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
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
                {/* Simple */}
                <div>
                  Owner: <span>{project.user?.email || 'Unknown'}</span>
                  {isOwner ? <span> Owner</span> : null}
                  {isShared ? <span> Shared</span> : null}
                </div>

                {isShared && (
                  <div>
                    Permissions:
                    {rights.includes('read') && <span>read</span>}
                    {rights.includes('write') && <span>write</span>}
                    {!rights.length && <span>none</span>}
                  </div>
                )}
              </td>
              <td>
                <input
                  type='text'
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
                <button onClick={() => setIsEditing(false)}>Cancel</button>
                <button onClick={handleSave}>
                  Save
                </button>
              </td>
            </>
            )
          : (
            <>
              <td>{project.name}
                {/* Simple */}
                <div>
                  Owner: <span>{project.user?.email || 'Unknown'}</span>
                  {isOwner ? <span> Owner</span> : null}
                  {isShared ? <span> Shared</span> : null}
                </div>

                {isShared && (
                  <div>
                    Permissions:
                    {rights.includes('read') && <span>read</span>}
                    {rights.includes('write') && <span>write</span>}
                    {!rights.length && <span>none</span>}
                  </div>
                )}
              </td>
              <td>{project.description}</td>
              <td>
                {
                  project.permission
                    ? (
                      <>
                        <button onClick={() => setIsEditing(true)}>Edit</button>
                        <button onClick={handleDelete}>
                          Delete
                        </button>
                      </>
                      )
                    : null
                }
                <button onClick={() => {
                  navigate(`/projects/${project.id}/tasks`)
                }}
                >
                  Tasks
                </button>

                {/* REACT */}
                {isOwner && (
                  <button onClick={() => onOpenShare(project)}>
                    Share
                  </button>
                )}
              </td>
            </>
            )
      }
    </tr>
  )
}

export default Project
