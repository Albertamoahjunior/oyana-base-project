import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as userService from '../services/user.service'
import type { User } from '../types/user'
import type { CreateUserPayload, UpdateUserPayload } from '../types/user'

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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateUserPayload }) =>
      userService.updateUser(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: userService.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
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
