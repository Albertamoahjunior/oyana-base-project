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
  name: string
  job: string
}

export interface UpdateUserPayload {
  name?: string
  job?: string
}
