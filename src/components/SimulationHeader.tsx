export type SimulationTab = 'radar' | 'rpg'

type Props = {
  activeTab: SimulationTab
  onTabChange: (tab: SimulationTab) => void
}

const tabs: { id: SimulationTab; label: string }[] = [
  { id: 'radar', label: '1. Radar Tabrakan (Vektor)' },
  { id: 'rpg', label: '2. RPG Boss Raid (Matriks)' },
]

export function SimulationHeader({ activeTab, onTabChange }: Props) {
  return (
    <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-mono font-bold text-white">[M]</div>
          <h1 className="text-lg font-bold tracking-tight text-white">Simulasi Aljabar Linear</h1>
        </div>
        <nav aria-label="Pilih simulasi" className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 w-full sm:w-auto">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-pressed={activeTab === id}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === id ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
