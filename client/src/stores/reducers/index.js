import { combineReducers } from 'redux'
import commentReducer from './comment-reducer'
import projectReducer from './project-reducer'
import taskReducer from './task-reducer'
import taskStatusReducer from './task-status-reducer'
import userReducer from './user-reducer'
import userSuggestionReducer from './user-suggestion-reducer'
import userAdminReducer from './user-admin-reducer'

const rootReducer = combineReducers({
  comment: commentReducer,
  project: projectReducer,
  task: taskReducer,
  taskStatus: taskStatusReducer,
  user: userReducer,
  userSuggestion: userSuggestionReducer,
  userAdmin: userAdminReducer
})

export default rootReducer
  