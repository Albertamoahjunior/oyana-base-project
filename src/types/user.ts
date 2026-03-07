export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  avatar: string
}

export interface ListResponse {
  data: User[]
  page: number
  per_page: number
  total: number
  total_pages: number
}

export interface CreateUserPayload {
  first_name: string
  last_name: string
  email: string
}

export interface UpdateUserPayload {
  first_name?: string
  last_name?: string
  email?: string
}

export interface UpdateUserResponse {
  first_name: string
  last_name: string
  email: string
  updatedAt: string
}

/** API create user response (e.g. 201). May be full User or just id. */
export type CreateUserResponse = User | { id: number | string }
