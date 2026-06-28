import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/parent')({
  component: ParentLayout,
})

function ParentLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600">PiggyPots Parent</h1>
          <div className="flex gap-4">
            {/* Nav links will go here */}
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}
