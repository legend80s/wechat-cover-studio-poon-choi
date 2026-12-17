import { useEffect, useRef, useState } from 'react'
import type { Brand } from '#/lib/type.ts'

export type FontFamily = Brand<string, 'font-family'>

type FontOption = {
  id: string
  label: string
  value?: FontFamily
  image?: string
}

// 字体选项配置
const FONT_OPTIONS: FontOption[] = [
  {
    id: 'system',
    label: '默认字体',
    // value: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft Yahei", sans-serif',
  },
  {
    id: 'wenkai',
    label: '霞鹜文楷',
    value: '"LXGW WenKai", "PingFang SC", "Microsoft YaHei", sans-serif' as FontFamily,
    image: 'https://img.wemd.app/fonts/previews/wenkai-light.png?v=2',
  },
  // KaiTi
  {
    id: 'kaiti',
    label: '楷体',
    value: '"KaiTi", "PingFang SC", "Microsoft YaHei", sans-serif' as FontFamily,
  },
]

interface FontSelectProps {
  value: FontFamily | undefined // 传入当前选中的字体名称
  onChange: (value: FontFamily | undefined) => void
}

export function FontSelect({ value, onChange }: FontSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // 根据当前 value 找到对应的选项
  const selectedOption = FONT_OPTIONS.find((opt) => opt.value === value) || FONT_OPTIONS[0]

  // 点击外部关闭下拉框
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (option: FontOption) => {
    onChange(option.value)
    setIsOpen(false)
  }

  // console.log('selectedOption:', selectedOption)

  return (
    <div className="form-group relative" ref={dropdownRef}>
      <label htmlFor="font-select" className="block text-sm font-semibold text-gray-700 mb-1.5">
        字体
      </label>

      {/* 触发器按钮 */}
      <button
        type="button"
        id="font-select"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D2E3DC] transition-all"
      >
        <span>{selectedOption.label}</span>
        {/* 下拉箭头 SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        >
          <title>下拉箭头 SVG</title>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* 下拉选项列表 */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1.5 px-1.5 space-y-0.5">
          {FONT_OPTIONS.map((option) => {
            const isSelected = selectedOption.id === option.id

            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(option)}
                className={`export-select-option w-full flex items-center justify-between px-2.5 py-2 rounded-md text-sm text-left transition-colors ${
                  isSelected
                    ? 'bg-[#DFECE7] text-gray-900 font-medium' // 复刻截图的浅绿灰选中背景
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {option.image ? (
                    <img
                      className="export-select-option-image h-[1.8rem] object-contain rounded"
                      src={option.image}
                      alt={option.label}
                    />
                  ) : (
                    <span
                      className="text-xl"
                      style={{
                        fontFamily: option.value,
                      }}
                    >
                      {option.label}
                    </span>
                  )}
                </div>

                {/* 选中的勾选图标 */}
                {isSelected && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-check export-select-check text-teal-700 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
