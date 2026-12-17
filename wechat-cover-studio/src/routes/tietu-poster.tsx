import { createFileRoute } from '@tanstack/react-router'

// html2canvas
import html2canvas from 'html2canvas-pro'

import './tietu-poster.css'
import { Eye, EyeOff, Info } from 'lucide-react'
import { Fragment, useRef, useState } from 'react'
import { type FontFamily, FontSelect } from '#/components/FontSelect'
import { LoadingText } from '#/components/LoadingText'
import { PaletteTheme } from '#/components/PaletteTheme'
import { useLocalStorage } from '#/hooks/useLocalStorage.ts'
import { useVisualViewportScale } from '#/hooks/useVisualViewportScale.ts'
import { cn } from '#/lib/utils'

export const Route = createFileRoute('/tietu-poster')({
  component: RouteComponent,
  // because this route uses window.visualViewport, which is not available during SSR, we need to disable SSR for this route
  // 否则会导致 transform scale 跳动，比如缩放到 1.5 刷新页面。scale 会从 1 突变到 window.devicePixelRatio
  // ssr: false,
})

type Config = {
  textColor: string
  bgColor: string
  topLabelEn: string
  topLabelZh: string
  titleLine1: string
  titleLine2: string
  titleLine2Color: string
  titleLine3: string
  subtitle: string
  btnText: string
  disclaimer: string
  fontFamily: undefined | FontFamily
}

const defaultConfig: Config = {
  bgColor: '#E3001B',
  textColor: '#ffffff',
  titleLine2Color: 'gold',
  topLabelEn: 'TECH BRIEF',
  topLabelZh: '技术观点',
  titleLine1: '技术负责人必须要给高管证明',
  titleLine2: 'SPA',
  titleLine3: '能给产品和用户带来更优结果',
  subtitle: [
    'Contemporary Web Architecture Guidance 指导默认采用 MPA 架构。管理人员和高级领导**必须**要求负责人提供证据，证明 SPAs 将为特定产品和受众带来更优异的结果',
    // 'OpenClaw：Node 24+，DSH 跑在 Node 工具链上，CC 的 Agent 调度也绕不开 JS',
    // '当年你笑前端切图仔，现在「不装」就被抛！',
  ].join('\n'),
  btnText: '值得深思',
  disclaimer: '个人观点 仅供参考',
  fontFamily: undefined,
}

function RouteComponent() {
  const [config, setConfig] = useLocalStorage<Config>(
    'poon_choi_tietu_poster_config',
    defaultConfig,
  )
  const {
    textColor,
    bgColor,
    topLabelEn,
    topLabelZh,
    titleLine1,
    titleLine2,
    titleLine2Color = defaultConfig.titleLine2Color,
    titleLine3,
    subtitle,
    btnText,
    disclaimer,
    fontFamily,
  } = config
  function setFactory<K extends keyof Config>(key: K) {
    return (value: Config[K]) =>
      setConfig((config) => {
        // console.trace('set' + key + value)
        // 点击一次颜色设置触发两次 log 无法解决
        // console.log(key, '=>', value, config[key], config[key] === value)
        // if (config[key] === value) {
        //   console.error('same value, skip')
        // return config
        // }
        // console.log('config before', '=>', JSON.stringify(config))
        return { ...config, [key]: value }
      })
  }

  // console.log('bgColor, textColor:', bgColor, textColor)

  const setTextColor = setFactory('textColor')
  const setBgColor = setFactory('bgColor')
  // console.log('render')
  const setTopLabelEn = setFactory('topLabelEn')
  const setTopLabelZh = setFactory('topLabelZh')
  const setTitleLine1 = setFactory('titleLine1')
  const setTitleLine2 = setFactory('titleLine2')
  const setTitleLine2Color = setFactory('titleLine2Color')
  const inputTitle2ColorRef = useRef<HTMLInputElement>(null)
  const setTitleLine3 = setFactory('titleLine3')
  const setSubtitle = setFactory('subtitle')
  const setBtnText = setFactory('btnText')
  const setDisclaimer = setFactory('disclaimer')
  // const [fontFamily, setFontFamily] = useState<FontFamily>()
  const setFontFamily = setFactory('fontFamily')

  // const [topLabelEn, setTopLabelEn] = useState('TECH BRIEF')
  // const [topLabelZh, setTopLabelZh] = useState('技术科普')
  // const [titleLine1, setTitleLine1] = useState('AI时代非前端也人手安装一个')
  // const [titleLine2, setTitleLine2] = useState('Node.js')
  // const [titleLine3, setTitleLine3] = useState('可以拒绝吗？')
  // const [subtitle, setSubtitle] = useState<string>(
  //   [
  //     '前有 OpenClaw 后有 Claude Code 和 DeepSeek Harness。',
  //     'OpenClaw：Node 24+，DSH 跑在 Node 工具链上，CC 的 Agent 调度也绕不开 JS',
  //     '当年你笑前端切图仔，现在「不装」就被抛！',
  //   ].join('\n'),
  // )
  // const [btnText, setBtnText] = useState('值得珍藏')
  const [showBtn, setShowBtn] = useState(true)
  // const [disclaimer, setDisclaimer] = useState('仅科普 无不良引导')
  const [showDisclaimer, setShowDisclaimer] = useState(true)

  const { csrReady } = useVisualViewportScale()

  // const [bgColor, setBgColor] = useState('whitesmoke')
  // const [textColor, setTextColor] = useState('white')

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
      // backgroundColor: '#xE3001B',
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
  const previewAreaRef = useRef<HTMLDivElement>(null)
  const factor = previewAreaRef.current
    ? Math.min((previewAreaRef.current?.getBoundingClientRect().height / 606) * 0.62, 0.97)
    : 1

  return (
    <main className="tietu-poster h-screen">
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
          <div className="flex gap-4 mb-1 items-center text-sm justify-between">
            <label htmlFor="input-title-2" className="">
              主标题 第二行 (超大字号)
            </label>

            {/* <!-- 新增：右侧 16px 的文字颜色取色器 --> */}
            <div className="flex items-center gap-1">
              <label
                htmlFor="input-title-2-color"
                className="cursor-pointer whitespace-nowrap hover:underline underline-offset-4"
                title={titleLine2Color}
              >
                颜色
              </label>
              <input
                type="color"
                id="input-title-2-color"
                ref={inputTitle2ColorRef}
                value={titleLine2Color}
                onChange={(e) => setTitleLine2Color(e.target.value)}
                style={{
                  cursor: 'pointer',
                  padding: 0,
                  width: '2em',
                }}
              />
              <button
                type="button"
                className="hover:underline underline-offset-4"
                onClick={() => setTitleLine2Color(defaultConfig.titleLine2Color)}
              >
                重置颜色
              </button>
            </div>
          </div>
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
            副标题 (可多行，**加粗**)
          </label>
          <textarea
            id="input-subtitle"
            value={subtitle}
            onChange={(e) => handleSubtitleChange(e.target.value)}
          ></textarea>
        </div>

        <FontSelect value={fontFamily} onChange={setFontFamily} />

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
              value={bgColor}
              onChange={(e) => {
                // console.log('setBgColor 1')
                setBgColor(e.target.value)
              }}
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
              onChange={(e) => {
                // console.log('setBgColor 2')
                setBgColor(e.target.value)
              }}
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

        <PaletteTheme
          currentBgColor={bgColor}
          currentColor={textColor}
          onBgColorChange={setBgColor}
          onTextColorChange={setTextColor}
        ></PaletteTheme>
        <button type="submit" className="download-btn" style={{}}>
          {generating ? '正在生成...' : '下载为高清图片'}
        </button>
      </form>

      <div className="preview-area" ref={previewAreaRef}>
        {!csrReady ? (
          <PosterSkeleton />
        ) : (
          // 海报容器 (下载时截取此区域)
          <div
            className="poster flex"
            id="poster"
            style={{
              backgroundColor: bgColor,
              color: textColor,
              flexDirection: 'column',
              transform: `scale(${factor})`,
            }}
          >
            <div className={cn('top-label', { hidden: !topCombined })} id="text-top">
              {topCombined}
            </div>

            <div className="main-title" style={{ fontFamily }}>
              <div className={cn('title-line-1', { hidden: !titleLine1 })} id="text-title-1">
                {titleLine1}
              </div>
              <div
                className={cn('title-line-2', { hidden: !titleLine2 })}
                id="text-title-2"
                style={{ color: titleLine2Color }}
              >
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
                fontFamily,
              }}
            >
              {parseMarkdownToReact(subtitle)}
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
  return (
    <LoadingText className="absolute top-[40vh] text-xl text-primary">
      Loading poster preview...
    </LoadingText>
  )
}

function parseMarkdownToReact(markdown: string) {
  return markdown
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((text) => {
      return <p key={text}>{parseBold(text)}</p>
    })
}

function parseBold(text: string) {
  // 按 **...** 分割，保留分隔符
  const parts = text.split(/(\*\*.*?\*\*)/g)

  return parts.map((part) => {
    const match = part.match(/^\*\*(.*?)\*\*$/)
    if (match) {
      return <strong key={match[1]}>{match[1]}</strong>
    }
    return <Fragment key={part}>{part}</Fragment>
  })
}
