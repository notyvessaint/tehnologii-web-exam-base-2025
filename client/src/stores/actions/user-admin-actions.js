import store from '../store'
import { SERVER } from '../../config/global'

export const getAllUsers = async () => {
  const token = store.getState().user.data.token

  return {
    type: 'GET_ALL_USERS',
    payload: async () => {
      const response = await fetch(`${SERVER}/admin/users`, {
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

      // refresh list after create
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

      // refresh list after update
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

      // refresh list after delete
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
