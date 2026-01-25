import store from '../store'
import { SERVER } from '../../config/global'

export const getAllComments = async (userId, projectId, taskId) => {
  const token = store.getState().user.data.token

  return {
    type: 'GET_ALL_COMMENTS',
    payload: async () => {
      const response = await fetch(
        `${SERVER}/api/users/${userId}/projects/${projectId}/tasks/${taskId}/comments`,
        {
          headers: {
            authorization: token
          }
        }
      )

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}


export const createComment = async (userId, projectId, taskId, comment) => {
  const token = store.getState().user.data.token

  return {
    type: 'CREATE_COMMENT',
    payload: async () => {
      let response = await fetch(
        `${SERVER}/api/users/${userId}/projects/${projectId}/tasks/${taskId}/comments`,
        {
          method: 'post',
          headers: {
            'Content-Type': 'application/json',
            authorization: token
          },
          body: JSON.stringify(comment)
        }
      )

      if (!response.ok) {
        throw response
      }

      response = await fetch(
        `${SERVER}/api/users/${userId}/projects/${projectId}/tasks/${taskId}/comments`,
        {
          headers: {
            authorization: token
          }
        }
      )

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}

export const updateComment = async (userId, projectId, taskId, id, comment) => {
  const token = store.getState().user.data.token

  return {
    type: 'UPDATE_COMMENT',
    payload: async () => {
      let response = await fetch(
        `${SERVER}/api/users/${userId}/projects/${projectId}/tasks/${taskId}/comments/${id}`,
        {
          method: 'put',
          headers: {
            'Content-Type': 'application/json',
            authorization: token
          },
          body: JSON.stringify(comment)
        }
      )

      if (!response.ok) {
        throw response
      }

      response = await fetch(
        `${SERVER}/api/users/${userId}/projects/${projectId}/tasks/${taskId}/comments`,
        {
          headers: {
            authorization: token
          }
        }
      )

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}

export const deleteComment = async (userId, projectId, taskId, id) => {
  const token = store.getState().user.data.token

  return {
    type: 'DELETE_COMMENT',
    payload: async () => {
      let response = await fetch(
        `${SERVER}/api/users/${userId}/projects/${projectId}/tasks/${taskId}/comments/${id}`,
        {
          method: 'delete',
          headers: {
            authorization: token
          }
        }
      )

      if (!response.ok) {
        throw response
      }

      response = await fetch(
        `${SERVER}/api/users/${userId}/projects/${projectId}/tasks/${taskId}/comments`,
        {
          headers: {
            authorization: token
          }
        }
      )

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}
