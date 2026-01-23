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

// REACT
export const getAllUsers = async ({
  pageNumber = "",
  pageSize = ""
} = {}) => {
  const token = store.getState().user.data.token;

  const url =
    `${SERVER}/api/admin/users` +
    `?pageSize=${pageSize || ""}` +
    `&pageNumber=${pageNumber === "" ? 0 : pageNumber}`;

  return {
    type: "GET_ALL_USERS",
    payload: async () => {
      const response = await fetch(url, {
        headers: {
          authorization: token
        }
      });

      if (!response.ok) {
        throw response;
      }

      // expected: { data, count }
      return response.json();
    }
  };
};