import type { User, ListResponse, CreateUserPayload, UpdateUserPayload } from '../types/user'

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

export async function fetchUsers(page: number, perPage = 6): Promise<ListResponse> {
  return request<ListResponse>(`?page=${page}&per_page=${perPage}`)
}

export async function fetchUser(id: number): Promise<User> {
  const data = await request<{ data: User }>(`/${id}`)
  return data.data
}

export async function createUser(payload: CreateUserPayload): Promise<{ id: string }> {
  return request<{ id: string }>('', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateUser(id: number, payload: UpdateUserPayload): Promise<void> {
  await request<{ updatedAt?: string }>(`/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export async function deleteUser(id: number): Promise<void> {
  await request<void>(`/${id}`, { method: 'DELETE' })
}
