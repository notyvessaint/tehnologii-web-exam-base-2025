import store from '../store'
import { SERVER } from '../../config/global'

export const getAllTaskStatuses = async () => {
  const token = store.getState().user.data.token

  return {
    type: 'GET_ALL_TASK_STATUSES',
    payload: async () => {
      const response = await fetch(`${SERVER}/admin/task-statuses`, {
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

export const createTaskStatus = async (taskStatus) => {
  const token = store.getState().user.data.token

  return {
    type: 'CREATE_TASK_STATUS',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/task-statuses`, {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
          authorization: token
        },
        body: JSON.stringify(taskStatus)
      })

      if (!response.ok) {
        throw response
      }

      // refresh list after create
      response = await fetch(`${SERVER}/admin/task-statuses`, {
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

export const updateTaskStatus = async (id, taskStatus) => {
  const token = store.getState().user.data.token

  return {
    type: 'UPDATE_TASK_STATUS',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/task-statuses/${id}`, {
        method: 'put',
        headers: {
          'Content-Type': 'application/json',
          authorization: token
        },
        body: JSON.stringify(taskStatus)
      })

      if (!response.ok) {
        throw response
      }

      // refresh list after update
      response = await fetch(`${SERVER}/admin/task-statuses`, {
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

export const deleteTaskStatus = async (id) => {
  const token = store.getState().user.data.token

  return {
    type: 'DELETE_TASK_STATUS',
    payload: async () => {
      let response = await fetch(`${SERVER}/admin/task-statuses/${id}`, {
        method: 'delete',
        headers: {
          authorization: token
        }
      })

      if (!response.ok) {
        throw response
      }

      // refresh list after delete
      response = await fetch(`${SERVER}/admin/task-statuses`, {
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
