import { useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'

interface CreateModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (name: string, job: string) => void | Promise<void>
}

export function CreateModal({ open, onClose, onSubmit }: CreateModalProps) {
  const [name, setName] = useState('')
  const [job, setJob] = useState('')

  if (!open) return null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit(name, job)
    setName('')
    setJob('')
    onClose()
  }

  function handleClose() {
    setName('')
    setJob('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-[1000]"
      onClick={handleClose}
    >
      <div
        className="bg-gray-900 border border-gray-700 rounded-xl p-6 min-w-[320px] max-w-[90vw] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="m-0 mb-4 text-xl font-semibold text-gray-100">Add user</h2>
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
