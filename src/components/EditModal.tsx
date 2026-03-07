import { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'
import type { User } from '../types/user'

interface EditModalProps {
  open: boolean
  user: User | null
  onClose: () => void
  onSubmit: (id: number, payload: { name: string; job: string }) => void | Promise<void>
}

function EditForm({
  user,
  onClose,
  onSubmit,
}: {
  user: User
  onClose: () => void
  onSubmit: (id: number, payload: { name: string; job: string }) => void | Promise<void>
}) {
  const [name, setName] = useState(() => `${user.first_name} ${user.last_name}`.trim())
  const [job, setJob] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit(user.id, { name, job })
    onClose()
  }

  return (
    <>
      <h2 className="m-0 mb-4 text-xl font-semibold text-gray-100">Edit user</h2>
      <form onSubmit={handleSubmit}>
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          required
        />
        <Input
          label="Job"
          value={job}
          onChange={(e) => setJob(e.target.value)}
          placeholder="Job title"
        />
        <Input
          label="Email"
          value={user.email}
          onChange={() => {}}
          disabled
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
        className="bg-gray-900 border border-gray-700 rounded-xl p-6 min-w-[320px] max-w-[90vw] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <EditForm key={user.id} user={user} onClose={onClose} onSubmit={onSubmit} />
      </div>
    </div>
  )
}
