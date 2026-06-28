import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/parent/')({
  component: ParentDashboard,
})

function ParentDashboard() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-gray-900">Family Dashboard</h2>
        <p className="text-gray-600">Manage your children's chores and rewards.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
           <div className="w-16 h-16 bg-indigo-50 rounded-full mb-4 flex items-center justify-center text-3xl">👶</div>
           <h3 className="text-xl font-semibold text-gray-900">Add a Child</h3>
           <p className="text-gray-500 text-sm mt-2">Start teaching financial literacy to your little ones.</p>
           <button className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition shadow-md">
             Get Started
           </button>
        </div>
      </div>
    </div>
  )
}
