import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { MoreVertical, Pencil, Trash2 } from 'lucide-react'
import { Button } from './Button'
import { Skeleton } from './Skeleton'
import type { User } from '../types/user'

const USER_LIST_SKELETON_ROWS = 6

function UserListSkeleton() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-900">
        {Array.from({ length: USER_LIST_SKELETON_ROWS }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-4 py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
          >
            <Skeleton circle className="w-10 h-10 shrink-0" />
            <Skeleton className="h-4 flex-1 max-w-[140px]" />
            <Skeleton className="h-3.5 flex-1 max-w-[180px]" />
            <Skeleton className="w-8 h-8 shrink-0 rounded-md" />
          </div>
        ))}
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
  setUserToEdit,
  setUserToDelete,
}: UserListProps) {
  const [menuOpenForId, setMenuOpenForId] = useState<number | null>(null)
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (menuOpenForId === null) return
    const btn = triggerRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    setMenuPosition({ top: rect.bottom + 4, left: rect.right - 120 })
  }, [menuOpenForId])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node
      const inTrigger = triggerRef.current?.contains(target)
      const inMenu = menuRef.current?.contains(target)
      if (!inTrigger && !inMenu) setMenuOpenForId(null)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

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
      <div className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-900">
        {users.map((user) => {
          const displayName = `${user.first_name} ${user.last_name}`.trim() || user.email
          const isMenuOpen = menuOpenForId === user.id
          return (
            <div
              key={user.id}
              className="flex items-center gap-4 px-4 py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0 bg-white dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800/80 cursor-pointer transition-colors"
              onClick={() => setUserToView(user)}
            >
              <img
                src={user.avatar}
                alt={displayName}
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />
              <span className="font-medium flex-1 min-w-0 truncate text-gray-900 dark:text-gray-100">{displayName}</span>
              <span className="text-gray-500 dark:text-gray-400 text-sm flex-1 min-w-0 truncate">{user.email}</span>
              <div
                className="relative shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  ref={isMenuOpen ? triggerRef : null}
                  type="button"
                  className="flex items-center justify-center w-8 h-8 rounded-md border-0 bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    setMenuOpenForId(isMenuOpen ? null : user.id)
                  }}
                  aria-label="Options"
                >
                  <MoreVertical size={20} />
                </button>
                {isMenuOpen &&
                  menuPosition &&
                  createPortal(
                    <div
                      ref={menuRef}
                      className="fixed min-w-[120px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-xl z-[100] overflow-hidden"
                      style={{ top: menuPosition.top, left: menuPosition.left }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className="flex items-center gap-2 w-full px-3 py-2.5 text-left text-sm border-0 bg-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        onClick={() => {
                          setUserToEdit(user)
                          setUserToView(null)
                          setMenuOpenForId(null)
                        }}
                      >
                        <Pencil size={14} />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-2 w-full px-3 py-2.5 text-left text-sm border-0 bg-transparent text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        onClick={() => {
                          setUserToDelete(user)
                          setMenuOpenForId(null)
                        }}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>,
                    document.body
                  )}
              </div>
            </div>
          )
        })}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-6">
          <Button
            variant="secondary"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="secondary"
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
