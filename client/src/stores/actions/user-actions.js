import store from '../store'
import { SERVER } from '../../config/global'

export const login = async (email, password) => {
  return {
    type: 'LOGIN',
    payload: async () => {
      const response = await fetch(`${SERVER}/auth/login`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      })

      if (!response.ok) {
        throw response
      }

      // original: this.data = await response.json()
      return response.json()
    }
  }
}

export const logout = async () => {
  const token = store.getState().user.data.token

  return {
    type: 'LOGOUT',
    payload: async () => {
      const response = await fetch(`${SERVER}/auth/logout`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          token
        })
      })

      if (!response.ok) {
        throw response
      }

      return true
    }
  }
}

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

      return response.json()
    }
  }
}

export const createUser = async (user) => {
  const token = store.getState().user.data.token

  return {
    type: 'CREATE_USER',
    payload: async () => {
      const response = await fetch(`${SERVER}/admin/users`, {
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

      const newUser = await response.json()
      const listResponse = await fetch(`${SERVER}/admin/users`, {
        headers: {
          authorization: token
        }
      })

      if (!listResponse.ok) {
        throw listResponse
      }

      return listResponse.json()
    }
  }
}

export const updateUser = async (userId, user) => {
  const token = store.getState().user.data.token

  return {
    type: 'UPDATE_USER',
    payload: async () => {
      const response = await fetch(`${SERVER}/admin/users/${userId}`, {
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

      const updatedUser = await response.json()
      const listResponse = await fetch(`${SERVER}/admin/users`, {
        headers: {
          authorization: token
        }
      })

      if (!listResponse.ok) {
        throw listResponse
      }

      return listResponse.json()
    }
  }
}

export const deleteUser = async (userId) => {
  const token = store.getState().user.data.token

  return {
    type: 'DELETE_USER',
    payload: async () => {
      const response = await fetch(`${SERVER}/admin/users/${userId}`, {
        method: 'delete',
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      const listResponse = await fetch(`${SERVER}/admin/users`, {
        headers: {
          authorization: token
        }
      })

      if (!listResponse.ok) {
        throw listResponse
      }

      return listResponse.json()
    }
  }
}