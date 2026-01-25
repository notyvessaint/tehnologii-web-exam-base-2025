const initialState = {
  data: [],
  count: 0,
  loading: false,
  error: null
}

export default function userAdminReducer(state = initialState, action) {
  switch (action.type) {
    // any request
    case `GET_ALL_USERS_PENDING`:
    case `CREATE_USER_PENDING`:
    case `UPDATE_USER_PENDING`:
    case `DELETE_USER_PENDING`:
      return {
        ...state,
        loading: true,
        error: null
      }

    // any success – payload is always { data, count } because we re-fetch the list
    case `GET_ALL_USERS_FULFILLED`:
    case `CREATE_USER_FULFILLED`:
    case `UPDATE_USER_FULFILLED`:
    case `DELETE_USER_FULFILLED`:
      return {
        ...state,
        loading: false,
        error: null,
        data: action.payload.data,
        count: action.payload.count
      }

    // any error
    case `GET_ALL_USERS_REJECTED`:
    case `CREATE_USER_REJECTED`:
    case `UPDATE_USER_REJECTED`:
    case `DELETE_USER_REJECTED`:
      return {
        ...state,
        loading: false,
        error: action.payload || action.error || 'User admin error'
      }

    default:
      return state
  }
}
