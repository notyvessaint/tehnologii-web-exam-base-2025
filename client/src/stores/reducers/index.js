import { combineReducers } from 'redux'
import commentReducer from './comment-reducer'
import projectReducer from './project-reducer'
import taskReducer from './task-reducer'
import userReducer from './user-reducer'
import userSuggestionReducer from './user-suggestion-reducer'
import userListReducer from './user-list-reducer'

const rootReducer = combineReducers({
  comment: commentReducer,
  project: projectReducer,
  task: taskReducer,
  user: userReducer,
  userSuggestion: userSuggestionReducer,
  userList: userListReducer
})

export default rootReducer
  