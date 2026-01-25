import store from '../store'
import { SERVER } from '../../config/global'

export const getAllUserGroups = async (
  {
    pageNumber = '',
    pageSize = '',
    filterField = '',
    filterValue = '',
    sortField = '',
    sortOrder = ''
  } = {}
) => {
  const token = store.getState().user.data.token

  const url = `${SERVER}/admin/user-groups` +
    `?pageSize=${pageSize || ''}` +
    `&pageNumber=${pageNumber === '' ? 0 : pageNumber}` +
    `&filterField=${filterField || ''}` +
    `&filterValue=${filterValue || ''}` +
    `&sortField=${sortField || ''}` +
    `&sortOrder=${sortOrder || ''}`

  return {
    type: 'GET_ALL_USER_GROUPS',
    payload: async () => {
      const response = await fetch(url, {
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      // expected: { data, count }
      return response.json()
    }
  }
}

export const createUserGroup = async (userGroup) => {
  const token = store.getState().user.data.token

  return {
    type: 'CREATE_USER_GROUP',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/user-groups`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          authorization: token
        },
        body: JSON.stringify(userGroup)
      })

      if (!response.ok) {
        throw response
      }

      // refresh list after create
      response = await fetch(`${SERVER}/admin/user-groups`, {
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

export const updateUserGroup = async (id, userGroup) => {
  const token = store.getState().user.data.token

  return {
    type: 'UPDATE_USER_GROUP',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/user-groups/${id}`, {
        method: 'put',
        headers: {
          'Content-Type': 'application/json',
          authorization: token
        },
        body: JSON.stringify(userGroup)
      })

      if (!response.ok) {
        throw response
      }

      // refresh list after update
      response = await fetch(`${SERVER}/admin/user-groups`, {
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

export const deleteUserGroup = async (id) => {
  const token = store.getState().user.data.token

  return {
    type: 'DELETE_USER_GROUP',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/user-groups/${id}`, {
        method: 'delete',
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      // refresh list after delete
      response = await fetch(`${SERVER}/admin/user-groups`, {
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