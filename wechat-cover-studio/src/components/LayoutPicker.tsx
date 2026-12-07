import { cn } from '#/lib/utils'

// LayoutPicker.tsx
const options = [
  { id: 'side-by-side', label: '左右布局' },
  { id: 'stacked', label: '上下布局' },
] as const

export type Layout = (typeof options)[number]['id']

interface LayoutPickerProps {
  value: Layout
  onChange: (val: Layout) => void
  nCells: number
}

export function LayoutPicker({ value, nCells, onChange }: LayoutPickerProps) {
  // console.log('value:', value)

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] text-slate-600 font-medium">图片布局</span>
      <div className="flex gap-3">
        {options.map((opt) => {
          const isActive = value === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              title={opt.label}
              className={`relative flex items-center justify-center w-[60px] h-[26px] rounded border-2 transition-all ${
                isActive
                  ? 'border-[var(--lagoon)] bg-sky-50'
                  : 'border-slate-300 bg-white hover:border-slate-400'
              }`}
            >
              {/* 2.35:1 比例的微缩线框图 */}
              <div className="w-[40px] h-[17px] border border-slate-400 rounded-[2px] relative overflow-hidden bg-white">
                {opt.id === 'side-by-side' ? (
                  <>
                    <div
                      className={cn(
                        'absolute inset-y-0 left-0  border-r border-slate-400 bg-slate-100',
                        nCells === 3 ? 'w-1/3' : 'w-1/2',
                      )}
                    />

                    <div
                      className={cn(
                        'absolute inset-y-0 right-0  bg-slate-50',
                        nCells === 3
                          ? 'w-1/3 border-l border-slate-400'
                          : 'w-1/2',
                      )}
                    />
                  </>
                ) : (
                  <>
                    <div
                      className={cn(
                        'absolute inset-x-0 top-0 border-b border-slate-400 bg-slate-100',
                        nCells === 3 ? 'h-1/3' : 'h-1/2',
                      )}
                    />
                    <div
                      className={cn(
                        'absolute inset-x-0 bottom-0 bg-slate-50',
                        nCells === 3
                          ? 'h-1/3 border-t border-slate-400'
                          : 'h-1/2',
                      )}
                    />
                  </>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
