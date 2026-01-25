import store from '../store'
import { SERVER } from '../../config/global'

export const getAllUsers = async ({
  pageNumber = '',
  pageSize = '',
  filterField = '',
  filterValue = '',
  sortField = '',
  sortOrder = ''
} = {}) => {
  const token = store.getState().user.data.token

  const url = `${SERVER}/admin/users` +
    `?pageSize=${pageSize || ''}` +
    `&pageNumber=${pageNumber === '' ? 0 : pageNumber}` +
    `&filterField=${filterField || ''}` +
    `&filterValue=${filterValue || ''}` +
    `&sortField=${sortField || ''}` +
    `&sortOrder=${sortOrder || ''}`

  return {
    type: 'GET_ALL_USERS',
    payload: async () => {
      const response = await fetch(url, {
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}

export const createUser = async (user) => {
  const token = store.getState().user.data.token

  return {
    type: 'CREATE_USER',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/users`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          authorization: token
        },
        body: JSON.stringify(user)
      })

      if (!response.ok) {
        throw response
      }

      response = await fetch(`${SERVER}/admin/users`, {
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}

export const updateUser = async (id, user) => {
  const token = store.getState().user.data.token

  return {
    type: 'UPDATE_USER',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/users/${id}`, {
        method: 'put',
        headers: {
          'Content-Type': 'application/json',
          authorization: token
        },
        body: JSON.stringify(user)
      })

      if (!response.ok) {
        throw response
      }

      response = await fetch(`${SERVER}/admin/users`, {
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}

export const deleteUser = async (id) => {
  const token = store.getState().user.data.token

  return {
    type: 'DELETE_USER',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/users/${id}`, {
        method: 'delete',
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      response = await fetch(`${SERVER}/admin/users`, {
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      return response.json()
    }
  }
}
