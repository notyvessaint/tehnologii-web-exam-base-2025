import './ProjectList.css'
import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import Project from './Project'
import Paginator from '../Paginator/Paginator'

//REACT
import { getAllProjects, shareProject } from '../../stores/actions/project-actions'
import { getAllUserSuggestions } from '../../stores/actions/user-suggestion-actions'

// selectors
const projectDataSelector = state => state.project.data
const projectCountSelector = state => state.project.count
const userIdSelector = state => state.user.data.id
// REACT
const suggestionsSelector = state => state.userSuggestion?.data || []

const ProjectList = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const projects = useSelector(projectDataSelector)
  const totalRecords = useSelector(projectCountSelector)
  const userId = useSelector(userIdSelector)

  const [pageNumber, setPageNumber] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [filterField, setFilterField] = useState('')
  const [filterValue, setFilterValue] = useState('')
  const [sortField, setSortField] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  // REACT
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [shareTargetProject, setShareTargetProject] = useState(null)
  const [email, setEmail] = useState('')
  const [canRead, setCanRead] = useState(true)
  const [canWrite, setCanWrite] = useState(false)
  const suggestions = useSelector(suggestionsSelector)

  useEffect(() => {
    if (!userId) {
      return
    }

    const loadProjects = async () => {
      const action = await getAllProjects(userId, {
        pageNumber,
        pageSize,
        filterField,
        filterValue,
        sortField,
        sortOrder
      })
      dispatch(action)
    }

    loadProjects()
  }, [dispatch, userId, pageNumber, pageSize, filterField, filterValue, sortField, sortOrder])

  // REACT
  useEffect(() => {
    if (!isShareOpen) return
    if (!email || email.length < 2) return

    const load = async () => {
      const action = await getAllUserSuggestions(email)
      dispatch(action)
    }

    load()
  }, [dispatch, email, isShareOpen])

  const openShareModal = (project) => {
    setShareTargetProject(project)
    setEmail('')
    setCanRead(true)
    setCanWrite(false)
    setIsShareOpen(true)
  }

  const closeShareModal = () => {
    setIsShareOpen(false)
    setShareTargetProject(null)
  }

  const doShare = async () => {
    if (!shareTargetProject) return
    const target = suggestions.find(u => u.email === email)

    if (!target) return
    const rights = canWrite ? ['read', 'write'] : ['read']
    const action = await shareProject(userId, shareTargetProject.id, {
      targetUserId: target.id,
      rights
    })

    dispatch(action)
    closeShareModal()
  }

  return (
    <div className='project-list'>
      <h1>Project List</h1>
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
          {/* REACT */}
          {projects.map(project => (
            <Project
            key={project.id}
            project={project}
            onOpenShare={openShareModal} />
          ))}
        </tbody>
      </table>
      
      {/* REACT */}
      {isShareOpen && (
      <div>
        <div>
          <h3>Share project</h3>

          <div style={{ marginBottom: 8, fontSize: 12, opacity: 0.9 }}>
            Project: <b>{shareTargetProject?.name}</b>
          </div>

          <label>Email</label>
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            list="share-email-list"
            placeholder="type email..."
          />

          <datalist id="share-email-list">
            {suggestions.map(u => (
              <option key={u.id} value={u.email} />
            ))}
          </datalist>

          <div style={{ marginTop: 10 }}>
            <label style={{ marginRight: 12 }}>
              <input
                type="checkbox"
                checked={canRead}
                onChange={(e) => {
                  const v = e.target.checked
                  setCanRead(v)
                  if (!v) setCanWrite(false)
                }}
              />
              read
            </label>

            <label>
              <input
                type="checkbox"
                checked={canWrite}
                disabled={!canRead}
                onChange={(e) => {
                  const v = e.target.checked
                  setCanWrite(v)
                  if (v) setCanRead(true)
                }}
              />
              write
            </label>
          </div>

          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button onClick={closeShareModal}>Cancel</button>
            <button onClick={doShare}>Share</button>
          </div>
        </div>
      </div>
    )}
      <Paginator
        onPageChange={pageNumber => setPageNumber(pageNumber)}
        onPageSizeChange={pageSize => setPageSize(pageSize)}
        totalRecords={totalRecords}
      />
      <div className='footer'>
        <button onClick={() => navigate('/projects/new')}>
          Create Project
        </button>
      </div>
    </div>
  )
}

export default ProjectList
