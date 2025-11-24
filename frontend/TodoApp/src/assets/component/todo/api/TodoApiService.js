import { apiClient } from "./apiClient";

export const getAllTodosApi = () => {
  return apiClient.get('/todos');
};

export const getTodoByIdApi = (username, id) => {
  return apiClient.get(`/users/${username}/todos/${id}`);
}

export const deleteTodoApi = (username, id) => {
  return apiClient.delete(`/users/${username}/todos/${id}`)
}

export const retrieveTodoApi = (username, id) => {
  return apiClient.get(`/users/${username}/todos/${id}`)
}

export const updateTodoApi = (username, id, todo) => {
  return apiClient.put(`/users/${username}/todos/${id}`, todo, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    }
  })
}

export const createTodoApi = (username, todo, token) => {
  return apiClient.post(`/users/${username}/todos`, todo, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization:token
    }
  })
}

