import { useState } from 'react'
import { useUser } from './hooks/useUser'
import { Button } from './components/Button'
import { UserList } from './components/UserList'
import { UserDetailsModal } from './components/UserDetailsModal'
import { CreateModal } from './components/CreateModal'
import { EditModal } from './components/EditModal'
import { DeleteDialog } from './components/DeleteDialog'
import type { CreateUserPayload, UpdateUserPayload } from './types/user'

function App() {
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const {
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
  } = useUser()

  async function handleCreateSubmit(payload: CreateUserPayload) {
    await createUser(payload)
    setCreateModalOpen(false)
  }

  async function handleEditSubmit(id: number, payload: UpdateUserPayload) {
    await updateUser(id, payload)
    setUserToEdit(null)
  }

  async function handleDeleteConfirm() {
    if (userToDelete) {
      await deleteUser(userToDelete.id)
      setUserToDelete(null)
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-6 text-left min-h-screen bg-gray-950 text-gray-100">
      <header className="flex items-center justify-between mb-6">
        <h1 className="m-0 text-2xl font-semibold">Users</h1>
        <Button variant="primary" onClick={() => setCreateModalOpen(true)}>
          Add user
        </Button>
      </header>
      {error && (
        <div className="py-3 px-4 mb-4 bg-red-500/15 border border-red-500 rounded-lg text-red-400 text-sm">
          <span>{error}</span>
        </div>
      )}
      <UserList
        users={users}
        page={page}
        totalPages={totalPages}
        loading={loading}
        error={error}
        setPage={setPage}
        setUserToView={setUserToView}
        setUserToEdit={setUserToEdit}
        setUserToDelete={setUserToDelete}
      />
      <UserDetailsModal
        open={!!userToView}
        user={userToView}
        onClose={() => setUserToView(null)}
      />
      <CreateModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateSubmit}
      />
      <EditModal
        open={!!userToEdit}
        user={userToEdit}
        onClose={() => setUserToEdit(null)}
        onSubmit={handleEditSubmit}
      />
      <DeleteDialog
        open={!!userToDelete}
        user={userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  )
}

export default App
