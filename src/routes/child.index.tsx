import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/child/')({
  component: ChildDashboard,
})

function ChildDashboard() {
  return (
    <div className="space-y-8 py-4">
      <header className="text-center space-y-2">
        <h2 className="text-4xl font-black text-yellow-500 drop-shadow-sm">MY POTS! 🍯</h2>
        <p className="text-yellow-700 font-bold">Earn coins by doing chores!</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <PotCard name="Savings" emoji="🏦" balance={0} color="bg-blue-100 border-blue-200" />
        <PotCard name="Gifting" emoji="🎁" balance={0} color="bg-pink-100 border-pink-200" />
        <PotCard name="Food" emoji="🍕" balance={0} color="bg-orange-100 border-orange-200" />
        <PotCard name="Maintenance" emoji="🏠" balance={0} color="bg-green-100 border-green-200" />
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-yellow-400">
        <h3 className="text-2xl font-black text-yellow-600 mb-4 flex items-center gap-2">
          <span>📋</span> MY CHORES
        </h3>
        <div className="text-center py-8 text-gray-400 font-medium">
          No chores today! 🎉<br />
          Ask your parents for some!
        </div>
      </div>
    </div>
  )
}

function PotCard({ name, emoji, balance, color }: { name: string, emoji: string, balance: number, color: string }) {
  return (
    <div className={`${color} border-4 rounded-3xl p-4 flex flex-col items-center justify-center gap-2 shadow-md transform active:scale-95 transition`}>
      <span className="text-4xl">{emoji}</span>
      <h4 className="font-black text-gray-700 uppercase text-sm tracking-widest">{name}</h4>
      <div className="bg-white rounded-full px-3 py-1 font-black text-gray-800 border-2 border-gray-200">
        🪙 {balance}
      </div>
    </div>
  )
}
