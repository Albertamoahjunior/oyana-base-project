import { ChevronLeft, ChevronRight, Trash2 } from 'lucide-react'
import { Button } from './Button'
import { Skeleton } from './Skeleton'
import type { User } from '../types/user'

const USER_LIST_SKELETON_ROWS = 10

function UserListSkeleton() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="w-full overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                <Skeleton className="h-4 w-24" />
              </th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                <Skeleton className="h-4 w-24" />
              </th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                <Skeleton className="h-4 w-20" />
              </th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                <Skeleton className="h-4 w-16" />
              </th>
              <th className="text-right py-3 px-4 w-12" />
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: USER_LIST_SKELETON_ROWS }).map((_, i) => (
              <tr key={i} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                <td className="py-3 px-4">
                  <Skeleton className="h-4 max-w-[120px]" />
                </td>
                <td className="py-3 px-4">
                  <Skeleton className="h-4 max-w-[120px]" />
                </td>
                <td className="py-3 px-4">
                  <Skeleton className="h-3.5 max-w-[180px]" />
                </td>
                <td className="py-3 px-4">
                  <Skeleton className="h-3.5 max-w-[200px]" />
                </td>
                <td className="py-3 px-4 text-right">
                  <Skeleton className="w-8 h-8 inline-block rounded-md" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

interface UserListProps {
  users: User[]
  page: number
  totalPages: number
  loading: boolean
  error: string | null
  setPage: (page: number) => void
  setUserToView: (user: User | null) => void
  setUserToEdit: (user: User | null) => void
  setUserToDelete: (user: User | null) => void
}

export function UserList({
  users,
  page,
  totalPages,
  loading,
  error,
  setPage,
  setUserToView,
  setUserToDelete,
}: UserListProps) {
  if (loading) {
    return <UserListSkeleton />
  }

  if (error) {
    return (
      <div className="py-8 text-center">
        <p className="text-red-600 dark:text-red-400">{error}</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="w-full overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                First Name
              </th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                Last Name
              </th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                Avatar
              </th>
              <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                Email
              </th>
              <th className="text-right py-3 px-4 w-12" aria-hidden="true" />
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-200 dark:border-gray-700 last:border-b-0 hover:bg-gray-100 dark:hover:bg-gray-800/80 cursor-pointer transition-colors"
                onClick={() => setUserToView(user)}
              >
                <td className="py-3 px-4 text-gray-900 dark:text-gray-100">
                  {user.first_name}
                </td>
                <td className="py-3 px-4 text-gray-900 dark:text-gray-100">
                  {user.last_name}
                </td>
                <td className="py-3 px-4 text-gray-900 dark:text-gray-100 text-sm min-w-0 max-w-[200px] truncate">
                  {user.avatar}
                </td>
                <td className="py-3 px-4 text-gray-900 dark:text-gray-100 text-sm">
                  {user.email}
                </td>
                <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border-0 bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation()
                      setUserToDelete(user)
                    }}
                    aria-label="Delete user"
                  >
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-start gap-2 mt-6">
          <Button
            variant="secondary"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Button
              key={p}
              variant={p === page ? 'primary' : 'secondary'}
              onClick={() => setPage(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </Button>
          ))}
          <Button
            variant="secondary"
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      )}
    </div>
  )
}
