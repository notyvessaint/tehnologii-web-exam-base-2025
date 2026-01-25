const initialState = {
  data: [],
  count: 0,
  loading: false,
  error: null
}

export default function commentReducer(state = initialState, action) {
  switch (action.type) {
    case `GET_ALL_COMMENTS_PENDING`:
    case `CREATE_COMMENT_PENDING`:
    case `UPDATE_COMMENT_PENDING`:
    case `DELETE_COMMENT_PENDING`:
      return {
        ...state,
        loading: true,
        error: null
      }

    case `GET_ALL_COMMENTS_FULFILLED`:
    case `CREATE_COMMENT_FULFILLED`:
    case `UPDATE_COMMENT_FULFILLED`:
    case `DELETE_COMMENT_FULFILLED`:
      return {
        ...state,
        loading: false,
        error: null,
        data: action.payload.data,
        count: action.payload.count
      }

    case `GET_ALL_COMMENTS_REJECTED`:
    case `CREATE_COMMENT_REJECTED`:
    case `UPDATE_COMMENT_REJECTED`:
    case `DELETE_COMMENT_REJECTED`:
      return {
        ...state,
        loading: false,
        error: action.payload || action.error || 'Comment error'
      }

    default:
      return state
  }
}
