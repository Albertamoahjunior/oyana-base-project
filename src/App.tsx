import { useState } from 'react'
import { Toaster } from 'sonner'
import { Sun, Moon } from 'lucide-react'
import { useUser } from './hooks/useUser'
import { useTheme } from './hooks/useTheme'
import { Button } from './components/Button'
import { UserList } from './components/UserList'
import { UserDetailsModal } from './components/UserDetailsModal'
import { CreateModal } from './components/CreateModal'
import { EditModal } from './components/EditModal'
import { DeleteDialog } from './components/DeleteDialog'
import type { CreateUserPayload, UpdateUserPayload } from './types/user'

function App() {
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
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
    <>
      <Toaster position="top-right" theme={theme} />
      <div className="w-full max-w-3xl mx-auto px-6 py-6 text-left min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <header className="flex items-center justify-between mb-6">
        <h1 className="m-0 text-2xl font-semibold">Users</h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Button variant="primary" onClick={() => setCreateModalOpen(true)}>
            Add user
          </Button>
        </div>
      </header>
      {error && (
        <div className="py-3 px-4 mb-4 bg-red-100 dark:bg-red-500/15 border border-red-400 dark:border-red-500 rounded-lg text-red-700 dark:text-red-400 text-sm">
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
        onEdit={(user) => {
          setUserToEdit(user)
          setUserToView(null)
        }}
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
    </>
  )
}

export default App
