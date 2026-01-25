const initialState = {
  data: [],
  count: 0,
  loading: false,
  error: null
}

export default function userGroupReducer(state = initialState, action) {
  switch (action.type) {
    // any request
    case `GET_ALL_USER_GROUPES_PENDING`:
    case `CREATE_USER_GROUP_PENDING`:
    case `UPDATE_USER_GROUP_PENDING`:
    case `DELETE_USER_GROUP_PENDING`:
      return {
        ...state,
        loading: true,
        error: null
      }

    // any success – payload is always { data, count } because we re-fetch the list
    case `GET_ALL_USER_GROUPES_FULFILLED`:
    case `CREATE_USER_GROUP_FULFILLED`:
    case `UPDATE_USER_GROUP_FULFILLED`:
    case `DELETE_USER_GROUP_FULFILLED`:
      return {
        ...state,
        loading: false,
        error: null,
        data: action.payload.data,
        count: action.payload.count
      }

    // any error
    case `GET_ALL_USER_GROUPES_REJECTED`:
    case `CREATE_USER_GROUP_REJECTED`:
    case `UPDATE_USER_GROUP_REJECTED`:
    case `DELETE_USER_GROUP_REJECTED`:
      return {
        ...state,
        loading: false,
        error: action.payload || action.error || 'User Group error'
      }

    default:
      return state
  }
}
