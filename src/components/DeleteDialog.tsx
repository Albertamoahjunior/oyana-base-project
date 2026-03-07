import { Button } from './Button'
import type { User } from '../types/user'

interface DeleteDialogProps {
  open: boolean
  user: User | null
  onClose: () => void
  onConfirm: () => void | Promise<void>
}

export function DeleteDialog({ open, user, onClose, onConfirm }: DeleteDialogProps) {
  if (!open || !user) return null

  const displayName = `${user.first_name} ${user.last_name}`.trim() || user.email

  async function handleConfirm() {
    await onConfirm()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[1000]"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 min-w-[280px] max-w-[90vw] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="m-0 mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Delete user</h2>
        <p className="m-0 mb-5 text-gray-600 dark:text-gray-400">Delete {displayName}?</p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirm}>
            Confirm
          </Button>
        </div>
      </div>
    </div>
  )
}
