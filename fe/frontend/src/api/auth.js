import client, { unwrapApiResponse } from './client.js'

async function registerMember(member, { signal } = {}) {
  const response = await client.post('/members', member, { signal, timeout: 10000 })
  return unwrapApiResponse(response)
}

async function loginMember(credentials, { signal } = {}) {
  const response = await client.post('/auth/login', credentials, { signal, timeout: 10000 })
  return unwrapApiResponse(response)
}

export { loginMember, registerMember }
