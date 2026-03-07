import { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'
import type { CreateUserPayload } from '../types/user'

interface CreateModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (payload: CreateUserPayload) => void | Promise<void>
}

export function CreateModal({ open, onClose, onSubmit }: CreateModalProps) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')

  if (!open) return null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit({ first_name: firstName, last_name: lastName, email })
    setFirstName('')
    setLastName('')
    setEmail('')
    onClose()
  }

  function handleClose() {
    setFirstName('')
    setLastName('')
    setEmail('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[1000]"
      onClick={handleClose}
    >
      <div
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 min-w-[320px] max-w-[90vw] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="m-0 mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Add user</h2>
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
            <Button type="button" variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Submit
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
