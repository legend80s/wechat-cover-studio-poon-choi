import { ClientOnly } from '@tanstack/react-router'
import { isSameColor } from '#/lib/color.ts'
import { LoadingText } from './LoadingText'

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
          backgroundImage: `url(https://pic1.zhimg.com/v2-0f86a4704003167642f64e3b97c4f332_1440w.jpg)`,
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
      {
        name: '庄严黑',
        background: '#1d1b1b',
        text: 'white',
      },
    ]

  return (
    <section className="scrollbar-thin form-group flex gap-2 flex-col  overflow-scroll border border-gray-300 rounded-md p-2">
      <span className="label">主题（{palette.length} 套）</span>

      <ClientOnly
        fallback={
          <LoadingText className="flex items-center h-28 text-sm">主题加载中……</LoadingText>
        }
      >
        <div className="flex gap-3">
          {palette.map(({ name, text, background, style }, index) => {
            const active =
              isSameColor(currentBgColor, background) && isSameColor(currentColor, text)
            const activeStyle = active
              ? {
                  outline: '2px solid var(--primary)',
                  outlineOffset: '1px',
                }
              : {}

            const genId = (text: Color, background: Color) => `theme-btn-${text}-${background}`

            // if (active) {
            //   setTimeout(() => {
            //     // biome-ignore lint/style/noNonNullAssertion: <explanation>
            //     scrollIntoView(document.getElementById(genId(text, background))!, {
            //       // behavior: 'instant',
            //     })
            //   }, 100)
            // }

            return (
              <button
                key={name}
                type="button"
                id={genId(text, background)}
                onClick={(event) => {
                  onBgColorChange(background)
                  onTextColorChange(text)
                  scrollIntoView(event.currentTarget)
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
      </ClientOnly>
    </section>
  )
}

type Color = string

function scrollIntoView(element: HTMLElement, opt?: ScrollIntoViewOptions) {
  return element.scrollIntoView({
    behavior: 'smooth',
    // block: 'center',
    inline: 'center',
    ...opt,
  })
}
