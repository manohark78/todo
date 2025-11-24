import { apiClient } from "./apiClient"


export const executeBasicAuthenticationService = (token) => {
  return apiClient.get('/basicauth', {
    headers: {
      Authorization: token
    }
  })
}

export const executeJwtAuthenticationService = (username, password) => {
    return apiClient.post(`/authenticate`, { username, password } 
  )
}
