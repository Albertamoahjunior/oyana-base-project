import { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'
import type { User } from '../types/user'
import type { UpdateUserPayload } from '../types/user'

interface EditModalProps {
  open: boolean
  user: User | null
  onClose: () => void
  onSubmit: (id: number, payload: UpdateUserPayload) => void | Promise<void>
}

function EditForm({
  user,
  onClose,
  onSubmit,
}: {
  user: User
  onClose: () => void
  onSubmit: (id: number, payload: UpdateUserPayload) => void | Promise<void>
}) {
  const [firstName, setFirstName] = useState(() => user.first_name)
  const [lastName, setLastName] = useState(() => user.last_name)
  const [email, setEmail] = useState(() => user.email)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit(user.id, { first_name: firstName, last_name: lastName, email })
    onClose()
  }

  return (
    <>
      <h2 className="m-0 mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Edit user</h2>
      <form onSubmit={handleSubmit}>
        <Input
          label="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First name"
          required
        />
        <Input
          label="Last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Last name"
          required
        />
        <Input
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <div className="flex gap-3 justify-end mt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </>
  )
}

export function EditModal({ open, user, onClose, onSubmit }: EditModalProps) {
  if (!open || !user) return null

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[1000]"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 min-w-[320px] max-w-[90vw] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <EditForm key={user.id} user={user} onClose={onClose} onSubmit={onSubmit} />
      </div>
    </div>
  )
}
