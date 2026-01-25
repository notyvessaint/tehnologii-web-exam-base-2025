const initialState = {
  data: [],
  count: 0,
  loading: false,
  error: null
}

export default function taskStatusReducer(state = initialState, action) {
  switch (action.type) {
    case `GET_ALL_TASK_STATUSES_PENDING`:
    case `CREATE_TASK_STATUS_PENDING`:
    case `UPDATE_TASK_STATUS_PENDING`:
    case `DELETE_TASK_STATUS_PENDING`:
      return {
        ...state,
        loading: true,
        error: null
      }

    case `GET_ALL_TASK_STATUSES_FULFILLED`:
    case `CREATE_TASK_STATUS_FULFILLED`:
    case `UPDATE_TASK_STATUS_FULFILLED`:
    case `DELETE_TASK_STATUS_FULFILLED`:
      return {
        ...state,
        loading: false,
        error: null,
        data: action.payload.data,
        count: action.payload.count
      }

    case `GET_ALL_TASK_STATUSES_REJECTED`:
    case `CREATE_TASK_STATUS_REJECTED`:
    case `UPDATE_TASK_STATUS_REJECTED`:
    case `DELETE_TASK_STATUS_REJECTED`:
      return {
        ...state,
        loading: false,
        error: action.payload || action.error || 'TaskStatus error'
      }

    default:
      return state
  }
}
