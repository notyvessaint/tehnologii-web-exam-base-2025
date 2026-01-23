import { combineReducers } from 'redux'
import projectReducer from './project-reducer'
import taskReducer from './task-reducer'
import userReducer from './user-reducer'
import userSuggestionReducer from './user-suggestion-reducer'
import usersReducer from './users-reducer'

const rootReducer = combineReducers({
  project: projectReducer,
  task: taskReducer,
  user: userReducer,
  users: usersReducer,
  userSuggestion: userSuggestionReducer
})

export default rootReducer
  