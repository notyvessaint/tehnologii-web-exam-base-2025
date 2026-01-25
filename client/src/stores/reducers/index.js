import { combineReducers } from 'redux'
import commentReducer from './comment-reducer'
import projectReducer from './project-reducer'
import taskReducer from './task-reducer'
import userReducer from './user-reducer'
import userSuggestionReducer from './user-suggestion-reducer'
import userAdminReducer from './user-admin-reducer'
import taskStatusReducer from './task-status-reducer'
import userGroupReducer from './user-group-reducer'

const rootReducer = combineReducers({
  comment: commentReducer,
  project: projectReducer,
  task: taskReducer,
  user: userReducer,
  userSuggestion: userSuggestionReducer,
  userAdmin: userAdminReducer,
  taskStatus: taskStatusReducer,
  userGroup: userGroupReducer
})

export default rootReducer