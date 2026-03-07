import { Button } from './Button'
import type { User } from '../types/user'

interface UserDetailsModalProps {
  open: boolean
  user: User | null
  onClose: () => void
  onEdit?: (user: User) => void
}

export function UserDetailsModal({ open, user, onClose, onEdit }: UserDetailsModalProps) {
  if (!open || !user) return null

  const displayName = `${user.first_name} ${user.last_name}`.trim() || '—'

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[1000]"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 min-w-[320px] max-w-[90vw] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="m-0 mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">User details</h2>
        <div className="text-center mb-6">
          <img
            src={user.avatar}
            alt={displayName}
            className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
          />
          <p className="text-lg font-semibold text-gray-900 dark:text-gray-100 m-0 mb-1">{displayName}</p>
          <p className="m-0 text-gray-600 dark:text-gray-400 text-sm">{user.email}</p>
        </div>
        <div className="flex gap-3 justify-end">
          {onEdit && (
            <Button variant="secondary" onClick={() => onEdit(user)}>
              Edit
            </Button>
          )}
          <Button variant="primary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
