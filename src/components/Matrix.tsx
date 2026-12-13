import type { ReactNode } from 'react'

type MatrixProps = {
  values: ReactNode[][]
}

export function Matrix({ values }: MatrixProps) {
  const columns = Math.max(...values.map(row => row.length), 0)
  if (!values.length || !columns) return null

  return (
    <div className="matrix-bracket font-serif italic">
      <div className="grid gap-x-5 gap-y-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(1.5rem, auto))` }}>
        {values.flatMap((row, rowIndex) =>
          Array.from({ length: columns }, (_, columnIndex) => (
            <div key={`${rowIndex}-${columnIndex}`} className="text-right">
              {row[columnIndex] ?? ''}
            </div>
          )),
        )}
      </div>
    </div>
  )
}

type VectorProps = {
  values: ReactNode[]
}

export function Arw({ chr }: { chr: ReactNode }) {
  return (<span className='inline relative font-serif italic'>{chr} <span className='absolute top-0 left-1/4 -translate-y-4'>→</span></span>)
}
export function Sym({ chr }: { chr: ReactNode }) {
  return (<span className='inline relative font-serif italic'>{chr}</span>)
}
export function Vector({ values }: VectorProps) {
  if (!values.length) return null

  return (
    <div className="matrix-bracket font-serif italic -translate-y-1/4">
      <div className="flex flex-col gap-y-2 text-right">
        {values.map((value, index) => <div key={index}>{value}</div>)}
      </div>
    </div>
  )
}
