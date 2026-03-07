import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import * as userService from '../services/user.service'
import type { User } from '../types/user'
import type { CreateUserPayload, UpdateUserPayload } from '../types/user'
import type { ListResponse } from '../types/user'

export function useUser() {
  const queryClient = useQueryClient()
  const [page, setPage] = useState(1)
  const [userToView, setUserToView] = useState<User | null>(null)
  const [userToEdit, setUserToEdit] = useState<User | null>(null)
  const [userToDelete, setUserToDelete] = useState<User | null>(null)

  const listQuery = useQuery({
    queryKey: ['users', page],
    queryFn: () => userService.fetchUsers(page),
  })

  const createMutation = useMutation({
    mutationFn: userService.createUser,
    onSuccess: (createdUser) => {
      queryClient.setQueryData<ListResponse>(['users', page], (old) => {
        if (!old) return old
        return {
          ...old,
          data: [createdUser, ...old.data],
        }
      })
      toast.success('User created')
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : String(error))
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateUserPayload }) =>
      userService.updateUser(id, payload),
    onSuccess: (response, { id }) => {
      queryClient.setQueryData<ListResponse>(['users', page], (old) => {
        if (!old) return old
        return {
          ...old,
          data: old.data.map((u) =>
            u.id === id ? { ...u, first_name: response.first_name, last_name: response.last_name, email: response.email } : u
          ),
        }
      })
      toast.success('User updated')
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : String(error))
    },
  })

  const deleteMutation = useMutation({
    mutationFn: userService.deleteUser,
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData<ListResponse>(['users', page], (old) => {
        if (!old) return old
        return { ...old, data: old.data.filter((u) => u.id !== deletedId) }
      })
      toast.success('User deleted')
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : String(error))
    },
  })

  const users = listQuery.data?.data ?? []
  const totalPages = listQuery.data?.total_pages ?? 0
  const loading = listQuery.isLoading
  const error = listQuery.error ? String(listQuery.error) : null

  function createUser(payload: CreateUserPayload) {
    return createMutation.mutateAsync(payload)
  }

  function updateUser(id: number, payload: UpdateUserPayload) {
    return updateMutation.mutateAsync({ id, payload })
  }

  function deleteUser(id: number) {
    return deleteMutation.mutateAsync(id)
  }

  function clearError() {
    listQuery.refetch()
  }

  return {
    users,
    page,
    totalPages,
    loading,
    error,
    userToView,
    userToEdit,
    userToDelete,
    setPage,
    setUserToView,
    setUserToEdit,
    setUserToDelete,
    createUser,
    updateUser,
    deleteUser,
    clearError,
  }
}
