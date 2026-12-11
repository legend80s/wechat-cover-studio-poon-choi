import { createFileRoute } from '@tanstack/react-router'

// html2canvas
import html2canvas from 'html2canvas-pro'

import './tietu-poster.css'
import { Eye, EyeOff, Info } from 'lucide-react'
import React, { useState } from 'react'
import { useVisualViewportScale } from '#/hooks/useVisualViewportScale.tsx'
import { cn } from '#/lib/utils'

export const Route = createFileRoute('/tietu-poster')({
  component: RouteComponent,
  // because this route uses window.visualViewport, which is not available during SSR, we need to disable SSR for this route
  // 否则会导致 transform scale 跳动，比如缩放到 1.5 刷新页面。scale 会从 1 突变到 window.devicePixelRatio
  // ssr: false,
})

function RouteComponent() {
  const [topLabelEn, setTopLabelEn] = useState('TECH BRIEF')
  const [topLabelZh, setTopLabelZh] = useState('技术科普')
  const [titleLine1, setTitleLine1] = useState('AI时代非前端也人手安装一个')
  const [titleLine2, setTitleLine2] = useState('Node.js')
  const [titleLine3, setTitleLine3] = useState('可以拒绝吗？')
  const [subtitle, setSubtitle] = useState<string>(
    [
      '前有 OpenClaw 后有 Claude Code 和 DeepSeek Harness。',
      'OpenClaw：Node 24+，DSH 跑在 Node 工具链上，CC 的 Agent 调度也绕不开 JS',
      '当年你笑前端切图仔，现在「不装」就被抛！',
    ].join('\n'),
  )
  const [btnText, setBtnText] = useState('值得珍藏')
  const [showBtn, setShowBtn] = useState(true)
  const [disclaimer, setDisclaimer] = useState('仅科普 无不良引导')
  const [showDisclaimer, setShowDisclaimer] = useState(true)

  const { csrReady, scale: devicePixelRatio } = useVisualViewportScale()

  const [bgColor, setBgColor] = useState('whitesmoke')
  const [textColor, setTextColor] = useState('white')
  // const [bgColor, setBgColor] = useState('#E3001B')

  // console.log('scale:', csrReady, devicePixelRatio)

  const handleSubtitleChange = (value: string) => {
    value = value.trim()
    if (value.includes('\n')) {
      // wrap into a <p> element
      setSubtitle(value)
    } else {
      setSubtitle(value)
    }
  }

  const [generating, setGenerating] = useState(false)

  // 特殊处理顶部标签：英文 + 空格 + 中文
  const topCombined = `${topLabelEn} ${topLabelZh}`.trim()

  // ================= 下载图片逻辑 =================
  const handleDownloadBtnClick = () => {
    const poster = /** @type {HTMLElement} */ (document.getElementById('poster'))

    setGenerating(true)

    // 提示文字变更
    // const originalText = downloadBtn.textContent
    // downloadBtn.textContent = '正在生成...'
    // downloadBtn.disabled = true

    // 临时取消缩放（scale），以保证生成图片的清晰度为原始尺寸 (750x1000)
    // const originalTransform = poster.style.transform
    // poster.style.transform = "scale(1)"
    // // 调整外边距防止视口闪烁
    // poster.style.margin = "100px"

    // 使用 html2canvas 截图
    // @ts-expect-error
    html2canvas(poster, {
      // scale: 2, // 2倍分辨率，生成 1500x2000 的高清图片
      // backgroundColor: '#E3001B',
      // useCORS: true,
      // logging: false,
    })
      .then((canvas) => {
        // 恢复预览状态的样式
        // poster.style.transform = originalTransform
        // poster.style.margin = "0"

        // 将 Canvas 转为图片 URL 并触发下载
        const imgData = canvas.toDataURL('image/png')
        const link = document.createElement('a')
        // TODO: 优化命名
        link.download = `技术科普海报_${Date.now()}.png`
        link.href = imgData
        link.click()
      })
      .catch((err) => {
        console.error('生成图片失败:', err)
        alert('生成图片失败，请检查浏览器兼容性。')

        // 恢复预览状态
        // poster.style.transform = originalTransform
        // poster.style.margin = "0"
      })
      .finally(() => {
        // 恢复按钮状态
        setGenerating(false)
      })
  }

  const hideBtnText = !btnText || !showBtn
  const hideDisclaimer = !disclaimer || !showDisclaimer

  return (
    <main className="tietu-poster">
      <form
        className="control-panel px-7 py-4"
        onSubmit={(e) => {
          e.preventDefault()
          handleDownloadBtnClick()
        }}
      >
        <h2 className="font-bold">海报文字设置</h2>
        <p
          className="flex gap-1 items-center"
          style={{ fontSize: '12px', color: '#888', marginBottom: '20px' }}
        >
          <Info size={'1.5em'}></Info> 内容留空则不展示该行，支持回车换行。
        </p>

        <div className="form-group">
          <label htmlFor="input-top-en" className="mb-1">
            顶部标签 (英文)
          </label>
          <input
            type="text"
            id="input-top-en"
            value={topLabelEn}
            onChange={(e) => setTopLabelEn(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="input-top-zh" className="mb-1">
            顶部标签 (中文)
          </label>
          <input
            type="text"
            id="input-top-zh"
            value={topLabelZh}
            onChange={(e) => setTopLabelZh(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="input-title-1" className="mb-1">
            主标题 第一行
          </label>
          <input
            type="text"
            id="input-title-1"
            value={titleLine1}
            onChange={(e) => setTitleLine1(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="input-title-2" className="mb-1">
            主标题 第二行 (超大字号)
          </label>
          <input
            type="text"
            id="input-title-2"
            value={titleLine2}
            onChange={(e) => setTitleLine2(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="input-title-3" className="mb-1">
            主标题 第三行
          </label>
          <input
            type="text"
            id="input-title-3"
            value={titleLine3}
            onChange={(e) => setTitleLine3(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="input-subtitle" className="mb-1">
            副标题 (可多行)
          </label>
          <textarea
            id="input-subtitle"
            value={subtitle}
            onChange={(e) => handleSubtitleChange(e.target.value)}
          ></textarea>
        </div>
        <div className="form-group">
          <div className="flex gap-2 mb-1">
            <label htmlFor="input-btn">左下角按钮</label>{' '}
            <button
              type="button"
              onClick={() => {
                setShowBtn(!showBtn)
              }}
              title="切换显示/隐藏"
            >
              {showBtn ? (
                <Eye className="text-gray-500 hover:text-inherit align-middle" size={18} />
              ) : (
                <EyeOff className="text-gray-500 hover:text-inherit" size={18} />
              )}
            </button>
          </div>
          <input
            type="text"
            id="input-btn"
            value={btnText}
            onChange={(e) => setBtnText(e.target.value)}
          />
        </div>
        <div className="form-group">
          <div className="flex gap-2 mb-1">
            <label htmlFor="input-disc" className="">
              右下角免责声明
            </label>

            <button
              type="button"
              onClick={() => {
                setShowDisclaimer(!showDisclaimer)
              }}
              title="切换显示/隐藏"
            >
              {showDisclaimer ? (
                <Eye className="text-gray-500 hover:text-inherit align-middle" size={18} />
              ) : (
                <EyeOff className="text-gray-500 hover:text-inherit" size={18} />
              )}
            </button>
          </div>
          <input
            type="text"
            id="input-disc"
            value={disclaimer}
            onChange={(e) => setDisclaimer(e.target.value)}
          />
        </div>

        <div className="form-group flex gap-8">
          <div>
            <div className="flex gap-2 mb-1">
              <label htmlFor="input-bg-color" className="">
                海报背景色
              </label>
            </div>
            <input
              type="color"
              id="input-bg-color"
              // value="#E3001B"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="custom-color-picker inline-block rounded-full!"
              style={{
                aspectRatio: '1',
                width: '2rem',
                height: '2rem',
                padding: 2,
                cursor: 'pointer',
              }}
            />
            {/* 支持输入任意色值 */}
            <input
              type="text"
              id="input-bg-color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="rounded-full border border-gray-300 px-2 py-1"
            />
          </div>
          <div>
            <div className="flex gap-2 mb-1">
              <label htmlFor="input-text-color" className="">
                海报文字颜色
              </label>
            </div>
            <input
              type="color"
              id="input-text-color"
              // value="#E3001B"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="custom-color-picker inline-block rounded-full!"
              style={{
                aspectRatio: '1',
                width: '2rem',
                height: '2rem',
                padding: 2,
                cursor: 'pointer',
              }}
            />

            {/* 支持输入任意色值 */}
            <input
              type="text"
              id="input-text-color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="rounded-full border border-gray-300 px-2 py-1"
            />
          </div>
        </div>

        {/* 多套主题 */}

        <Theme onBgColorChange={setBgColor} onTextColorChange={setTextColor}></Theme>
        <button type="submit" className="download-btn" style={{}}>
          {generating ? '正在生成...' : '下载为高清图片'}
        </button>
      </form>

      <div className="preview-area">
        {!csrReady ? (
          <PosterSkeleton />
        ) : (
          // 海报容器 (下载时截取此区域)
          <div
            className="poster"
            id="poster"
            style={{
              backgroundColor: bgColor,
              color: textColor,
              flexDirection: 'column',
              transform: `scale(${0.84 / devicePixelRatio})`,
            }}
          >
            <div className={cn('top-label', { hidden: !topCombined })} id="text-top">
              {topCombined}
            </div>

            <div className="main-title">
              <div className={cn('title-line-1', { hidden: !titleLine1 })} id="text-title-1">
                {titleLine1}
              </div>
              <div className={cn('title-line-2', { hidden: !titleLine2 })} id="text-title-2">
                {titleLine2}
              </div>
              <div className={cn('title-line-3', { hidden: !titleLine3 })} id="text-title-3">
                {titleLine3}
              </div>
            </div>

            <div
              className={cn('divider', { hidden: !subtitle && !titleLine3 })}
              style={{
                backgroundColor: textColor,
              }}
              id="divider-line"
            ></div>

            <div
              className="subtitle"
              id="text-subtitle"
              style={{
                display: subtitle ? 'flex' : 'none',
                flexDirection: 'column',
                justifyContent: 'space-around',
                flex: 1,
              }}
            >
              {subtitle
                .split('\n')
                .filter((line) => line.trim() !== '')
                .map((text) => {
                  return <p key={text}>{text}</p>
                })}
            </div>

            <div
              className={cn('bottom-area mt-3', hideBtnText ? 'justify-end' : 'justify-between')}
              id="bottom-area"
              style={{ display: hideBtnText && hideDisclaimer ? 'none' : 'flex' }}
            >
              <div
                className={`btn-collect ${hideBtnText ? 'hidden' : ''}`}
                style={{ borderColor: textColor }}
                id="text-btn"
              >
                {btnText}
              </div>

              <div
                className={`watermark ${hideDisclaimer ? 'hidden' : 'flex'}`}
                style={{ color: textColor }}
                id="watermark"
              >
                <div className="watermark-top" id="text-disc">
                  {disclaimer}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function PosterSkeleton() {
  return <p className="text-gray-500 absolute top-[40vh]">Loading poster preview...</p>
}

function Theme({
  onBgColorChange,
  onTextColorChange,
}: {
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
          return (
            <button
              key={name}
              type="button"
              onClick={() => {
                onBgColorChange(background)
                onTextColorChange(text)
              }}
              style={{
                backgroundColor: background,
                color: text,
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
