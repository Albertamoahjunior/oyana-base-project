import type { User, ListResponse, CreateUserPayload, CreateUserResponse, UpdateUserPayload, UpdateUserResponse } from '../types/user'

const baseUrl = (() => {
  const url = import.meta.env.VITE_SERVICE_API_URL || 'https://reqres.in/api'
  const normalized = url.replace(/\/$/, '')
  return normalized.endsWith('/users') ? normalized : `${normalized}/users`
})()

const apiKey = import.meta.env.VITE_SERVICE_API_KEY as string | undefined

function headers(): HeadersInit {
  const h: HeadersInit = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  }
  if (apiKey) {
    (h as Record<string, string>)['x-api-key'] = apiKey
  }
  return h
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: { ...headers(), ...options.headers },
  })
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  if (res.status === 204) {
    return undefined as T
  }
  return res.json()
}

export async function fetchUsers(page: number, perPage = 10): Promise<ListResponse> {
  return request<ListResponse>(`?page=${page}&per_page=${perPage}`)
}

export async function fetchUser(id: number): Promise<User> {
  const data = await request<{ data: User }>(`/${id}`)
  return data.data
}

const DEFAULT_AVATAR = 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'

function toUser(response: CreateUserResponse, payload: CreateUserPayload): User {
  if ('email' in response && 'first_name' in response && 'last_name' in response && 'avatar' in response) {
    return { ...response, id: Number(response.id) }
  }
  const id = typeof response.id === 'string' ? Number(response.id) : response.id
  return {
    id,
    email: payload.email,
    first_name: payload.first_name,
    last_name: payload.last_name,
    avatar: DEFAULT_AVATAR,
  }
}

export async function createUser(payload: CreateUserPayload): Promise<User> {
  const data = await request<CreateUserResponse>('', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return toUser(data, payload)
}

export async function updateUser(id: number, payload: UpdateUserPayload): Promise<UpdateUserResponse> {
  return request<UpdateUserResponse>(`/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteUser(id: number): Promise<void> {
  await request<void>(`/${id}`, { method: 'DELETE' })
}
