import { useState } from 'react'

export function PaletteTheme({
  currentColor,
  currentBgColor,
  onBgColorChange,
  onTextColorChange,
}: {
  currentColor: string
  currentBgColor: string
  onBgColorChange: (color: string) => void
  onTextColorChange: (color: string) => void
}) {
  const [selected, setSelected] = useState<{ color?: string; bgColor?: string }>({})
  const palette: { name: string; background: string; text: string; style?: React.CSSProperties }[] =
    [
      {
        name: '经典正红色',
        background: '#E3001B',
        text: 'white',
      },
      {
        name: '故宫宫墙红',
        background: '#C0362B',
        text: 'white',
        // https://zhuanlan.zhihu.com/p/111498764

        style: {
          backgroundImage: `url(https://picx.zhimg.com/v2-810c879a661c31f2cdbce8eefc8f26b1_1440w.jpg)`,
          backgroundSize: '100%',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
        },
      },

      {
        name: '微信绿',
        background: '#07c160',
        text: 'white',
        // https://simpleicons.org/?q=wechat&slug=wechat
        style: {
          backgroundColor: '#07c16096',
          backgroundImage: `url(https://cdn.simpleicons.org/wechat)`,
          backgroundSize: '90%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        },
      },
      {
        name: '支付宝蓝',
        background: '#1677FF',
        text: 'white',
        style: {
          backgroundColor: '#1677FF96',
          backgroundImage: `url(https://cdn.simpleicons.org/alipay)`,
          backgroundSize: '100%',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
        },
      },
      // {
      //   name: '故宫宫墙红5',
      //   background: '#C0362B',
      //   text: 'white',
      // },
    ]

  return (
    <section className="form-group flex gap-2 flex-col  overflow-scroll border border-gray-300 rounded-md p-2">
      <label htmlFor="input-bg-color" className="">
        主题（{palette.length} 套）
      </label>

      <div className="flex gap-3">
        {palette.map(({ name, text, background, style }, index) => {
          const activeStyle =
            currentBgColor === background && currentColor === text
              ? {
                  outline: '2px solid var(--primary)',
                  outlineOffset: '1px',
                }
              : {}

          return (
            <button
              key={name}
              type="button"
              onClick={() => {
                onBgColorChange(background)
                onTextColorChange(text)
                setSelected({ color: text, bgColor: background })
              }}
              style={{
                backgroundColor: background,
                color: text,
                ...activeStyle,
                ...style,
              }}
              className="w-28 h-28 font-bold text-white rounded-2xl px-4 py-2 aspect-square"
            >
              #{index + 1}
              <br />
              {name}
            </button>
          )
        })}
      </div>
    </section>
  )
}
