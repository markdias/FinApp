import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/child')({
  component: ChildLayout,
})

function ChildLayout() {
  return (
    <div className="min-h-screen bg-yellow-50">
      <nav className="bg-yellow-400 p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black text-white italic tracking-tight">PIGGYPOTS! 🐷</h1>
          <div className="bg-white rounded-full px-4 py-1 font-bold text-yellow-600 shadow-sm">
             Gold: 🪙 0
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}
