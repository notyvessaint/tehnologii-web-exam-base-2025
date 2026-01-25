import './App.css'
import React from 'react'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import AuthGuard from '../AuthGuard'
import LoginForm from '../LoginForm'
import ProjectList from '../ProjectList'
import ProjectForm from '../ProjectForm/ProjectForm'
import TaskList from '../TaskList'
import TaskForm from '../TaskForm'
import TaskDetails from '../TaskDetails'
import Dashboard from '../Dashboard'
import CommentList from '../CommentList'
import CommentForm from '../CommentForm'
import UserList from '../UserList'
import UserForm from '../UserForm'
import TaskStatusList from '../TaskStatusList'
import TaskStatusForm from '../TaskStatusForm'
import UserGroupList from '../UserGroupList'
import UserGroupForm from '../UserGroupForm'
import ErrorDisplay from '../ErrorDisplay'

import { logout } from '../../stores/actions/user-actions'

// selectors
const userDataSelector = state => state.user.data

const App = () => {
  const dispatch = useDispatch()
  const userData = useSelector(userDataSelector)

  const isAuthenticated = !!userData.token

  const handleLogout = async () => {
    const action = await logout()
    dispatch(action)
  }

  return (
    <div className='app'>
      {isAuthenticated && (
        <div className='app-header'>
          <div>
            <h5>Welcome, {userData.email}</h5>
          </div>
          <div>
            <button onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      )}

      <ErrorDisplay />

      <Router>
        <Routes>
          <Route path='/login' element={<LoginForm />} />

          <Route
            path='/'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <Dashboard />
              </AuthGuard>
            }
          />

          <Route
            path='/dashboard/:type'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <Dashboard />
              </AuthGuard>
            }
          />

          <Route
            path='/projects'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <ProjectList />
              </AuthGuard>
            }
          />

          <Route
            path='/projects/new'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <ProjectForm />
              </AuthGuard>
            }
          />
          <Route
            path='/projects/:pid/tasks'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <TaskList />
              </AuthGuard>
            }
          />
          <Route
            path='/projects/:pid/tasks/new'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <TaskForm />
              </AuthGuard>
            }
          />
          <Route
            path='/projects/:pid/tasks/:tid'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <TaskDetails />
              </AuthGuard>
            }
          />
          <Route
            path='/projects/:pid/tasks/:tid/comments'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <CommentList />
              </AuthGuard>
            }
          />
          <Route
            path='/projects/:pid/tasks/:tid/comments/new'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <CommentForm />
              </AuthGuard>
            }
          />
          <Route
            path='/users'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <UserList />
              </AuthGuard>
            }
          />
          <Route
            path='/users/new'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <UserForm />
              </AuthGuard>
            }
          />
          <Route
            path='/task-statuses'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <TaskStatusList />
              </AuthGuard>
            }
          />
          <Route
            path='/task-statuses/new'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <TaskStatusForm />
              </AuthGuard>
            }
          />
          <Route
            path='/user-groups'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <UserGroupList />
              </AuthGuard>
            }
          />
          <Route
            path='/user-groups/new'
            element={
              <AuthGuard isAuthenticated={isAuthenticated}>
                <UserGroupForm />
              </AuthGuard>
            }
          />
        </Routes>
      </Router>
    </div>
  )
}

export default App
