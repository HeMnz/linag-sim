import { useState } from 'react'
import { RadarSimulation } from './components/RadarSimulation'
import { RpgSimulation } from './components/RpgSimulation'
import { ArrowBigLeft, ArrowBigRight } from 'lucide-react'

function App() {
  const [currentPage, setCurrentPage] = useState(0)
  const pages = [
    <RadarSimulation />,
    <RpgSimulation />
  ]
  return (
    <div className="min-h-dvh flex flex-col relative">
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 *:min-h-dvh">
        {pages[currentPage]}
      </main>
      <div className='fixed w-full bottom-0 opacity-5 hover:opacity-100 transition-all duration-500'>
        <div className='w-full flex max-w-7xl justify-center items-center p-4 gap-4 mx-auto'>
          <button onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage <1} className='bg-slate-800 disabled:bg-neutral-500 text-white hover:bg-slate-900 border grid place-content-center rounded-xl p-4'><ArrowBigLeft /></button>
          <button className='cursor-default bg-slate-800 text-white border grid place-content-center rounded-xl p-4'> halaman {currentPage + 1}/{pages.length}</button>
          <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage >= pages.length - 1} className='bg-slate-800 disabled:bg-neutral-500 text-white hover:bg-slate-900 border grid place-content-center rounded-xl p-4'><ArrowBigRight /></button></div>
      </div>
    </div>
  )
}

export default App
