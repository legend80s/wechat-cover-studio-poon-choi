import { createFileRoute } from '@tanstack/react-router'

// html2canvas
import html2canvas from 'html2canvas'

import './tietu-poster.css'
import { useEffect } from 'react'

export const Route = createFileRoute('/tietu-poster')({
  component: RouteComponent,
})

let inited = false

function RouteComponent() {
  useEffect(() => {
    if (!inited) {
      init()
      inited = true
    }
  }, [])

  return (
    <main className="tietu-poster">
      <div className="control-panel">
        <h2>海报文字设置</h2>
        <p style={{ fontSize: '12px', color: '#888', marginBottom: '20px' }}>
          * 内容留空则不展示该行，支持回车换行。
        </p>

        <div className="form-group">
          <label htmlFor="input-top-en">顶部标签 (英文)</label>
          <input type="text" id="input-top-en" value="TECH BRIEF" />
        </div>
        <div className="form-group">
          <label htmlFor="input-top-zh">顶部标签 (中文)</label>
          <input type="text" id="input-top-zh" value="技术科普" />
        </div>
        <div className="form-group">
          <label htmlFor="input-title-1">主标题 第一行</label>
          <input
            type="text"
            id="input-title-1"
            value="AI时代非前端也人手安装一个"
          />
        </div>
        <div className="form-group">
          <label htmlFor="input-title-2">主标题 第二行 (超大字号)</label>
          <input type="text" id="input-title-2" value="Node.js" />
        </div>
        <div className="form-group">
          <label htmlFor="input-title-3">主标题 第三行</label>
          <input type="text" id="input-title-3" value="可以拒绝吗？" />
        </div>
        <div className="form-group">
          <label htmlFor="input-subtitle">副标题 (可多行)</label>
          <textarea id="input-subtitle">
            前有 OpenClaw 后有 Claude Code 和 DeepSeek Harness。 OpenClaw 要求
            Node 24+，DSH 底层跑在 Node 工具链上，CC 的 Agent 调度也绕不开 JS
            生态。 当年你笑前端切图仔，现在「不装」就被抛！
          </textarea>
        </div>
        <div className="form-group">
          <label htmlFor="input-btn">左下角按钮</label>
          <input type="text" id="input-btn" value="建议收藏" />
        </div>
        <div className="form-group">
          <label htmlFor="input-disc">右下角免责声明</label>
          <input type="text" id="input-disc" value="仅科普 无不良引导" />
        </div>

        <button type="submit" className="download-btn" id="downloadBtn">
          下载为高清图片
        </button>
      </div>

      <div className="preview-area">
        {/* <!-- 海报容器 (下载时截取此区域) --> */}
        <div
          className="poster"
          id="poster"
          style={{
            backgroundColor: '#e5dede',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* <!-- 顶部标签 --> */}
          <div className="top-label" id="text-top">
            TECH INSIGHT 技术科普
          </div>

          {/* <!-- 主标题 --> */}
          <div className="main-title">
            <div className="title-line-1" id="text-title-1">
              AI时代非前端也人手装一个
            </div>
            <div className="title-line-2" id="text-title-2">
              Node.js
            </div>
            <div className="title-line-3" id="text-title-3">
              可以拒绝吗？
            </div>
          </div>

          {/* <!-- 分割线 --> */}
          <div className="divider" id="divider-line"></div>

          {/* <!-- 副标题 --> */}
          <div
            className="subtitle"
            id="text-subtitle"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              flex: 1,
            }}
          ></div>

          {/* <!-- 底部区域 --> */}
          <div className="bottom-area" id="bottom-area">
            {/* <!-- 左侧按钮 --> */}
            <div className="btn-collect" id="text-btn">
              建议收藏
            </div>

            {/* <!-- 右侧水印 --> */}
            <div className="watermark">
              <div className="watermark-top" id="text-disc">
                仅科普 无不良引导
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function init() {
  // @ts-check
  // 获取表单输入框和对应的文本容器
  const bindings = [
    { input: 'input-top-en', text: 'text-top', prefix: '' },
    { input: 'input-top-zh', text: 'text-top', prefix: ' ' },
    { input: 'input-title-1', text: 'text-title-1' },
    { input: 'input-title-2', text: 'text-title-2' },
    { input: 'input-title-3', text: 'text-title-3' },
    { input: 'input-subtitle', text: 'text-subtitle' },
    { input: 'input-btn', text: 'text-btn' },
    { input: 'input-disc', text: 'text-disc' },
    // { input: "input-wechat", text: "text-wechat" },
  ]
  // 用来缓存元素最初的 display 属性
  const initialDisplayMap = new Map()

  // 在第一次 updatePoster() 执行前，记录原始的 display
  const textIds = bindings.map((b) => b.text)
  textIds.forEach((id) => {
    const el = document.getElementById(id)
    if (el) {
      // 获取当前浏览器计算出的最终样式（比如 flex, block 等）
      const originalDisplay = window.getComputedStyle(el).display
      initialDisplayMap.set(id, originalDisplay)
    }
  })

  // 渲染函数：将表单值写入海报，并处理隐藏逻辑
  function updatePoster() {
    // 特殊处理顶部标签：英文 + 空格 + 中文

    const topEn: string = (
      document.getElementById('input-top-en') as HTMLInputElement
    ).value
    const topZh: string = (
      document.getElementById('input-top-zh') as HTMLInputElement
    ).value
    const topTextEl = document.getElementById('text-top') as HTMLElement

    const topCombined = (topEn + ' ' + topZh).trim()
    topTextEl.textContent = topCombined
    topTextEl.style.display = topCombined ? 'block' : 'none'

    // 处理其他普通绑定项
    bindings.forEach((bind) => {
      // 跳过已经处理过的顶部英文和中文
      if (bind.input === 'input-top-en' || bind.input === 'input-top-zh') return

      const inputEl = document.getElementById(bind.input) as
        | HTMLInputElement
        | HTMLTextAreaElement
      const textEl = document.getElementById(bind.text) as HTMLElement

      const value = inputEl.value.trim()

      if (value === '') {
        textEl.style.display = 'none'
      } else {
        // textEl.style.display = "block"
        textEl.style.display = initialDisplayMap.get(bind.text)

        console.log('value:', value)
        if (value.includes('\n')) {
          // wrap into a <p> element
          textEl.innerHTML = value
            .trim()
            .split('\n')
            .filter((line) => line.trim() !== '')
            .map((line) => `<p>${line}</p>`)
            .join('\n')
        } else {
          textEl.textContent = value
        }
      }
    })

    // 处理分割线：如果副标题和第三行都没有内容，则隐藏分割线
    const subtitleValue = (
      document.getElementById('input-subtitle') as HTMLInputElement
    ).value.trim()
    const line3Value = (
      document.getElementById('input-title-3') as HTMLInputElement
    ).value.trim()
    const dividerEl = document.getElementById('divider-line') as HTMLElement
    if (!subtitleValue && !line3Value) {
      dividerEl.style.display = 'none'
    } else {
      dividerEl.style.display = 'block'
    }

    const isBottomText1Hidden =
      (document.getElementById('text-btn') as HTMLElement).style.display ===
      'none'
    const isBottomText2Hidden =
      (document.getElementById('text-disc') as HTMLElement).style.display ===
      'none'
    const bottomAreaContainer = /** @type {HTMLElement} */ (
      document.getElementById('bottom-area') as HTMLElement
    )

    console.log('bottomText1:', isBottomText1Hidden)
    console.log('bottomText2:', isBottomText2Hidden)

    if (isBottomText1Hidden && isBottomText2Hidden) {
      bottomAreaContainer.style.display = 'none'
    } else {
      bottomAreaContainer.style.display = 'flex'
    }

    // 处理右下角公众号：如果没有文字，隐藏整个容器（包含图标）
    // const wechatText = document.getElementById("input-wechat").value.trim()
    // const wechatContainer = document.getElementById("text-wechat-container")
    // if (wechatText === "") {
    //   wechatContainer.style.display = "none"
    // } else {
    //   wechatContainer.style.display = "flex"
    // }
  }

  // 给所有 input 和 textarea 绑定实时输入事件
  document
    .querySelectorAll('.form-group input, .form-group textarea')
    .forEach((el) => {
      el.addEventListener('input', updatePoster)
    })

  // 初始化渲染一次
  updatePoster()

  // ================= 下载图片逻辑 =================
  const downloadBtn = document.getElementById(
    'downloadBtn',
  ) as HTMLButtonElement

  downloadBtn.addEventListener('click', () => {
    const poster = /** @type {HTMLElement} */ (
      document.getElementById('poster')
    )

    // 提示文字变更
    const originalText = downloadBtn.textContent
    downloadBtn.textContent = '正在生成...'
    downloadBtn.disabled = true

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
        link.download = '技术科普海报_' + new Date().getTime() + '.png'
        link.href = imgData
        link.click()

        // 恢复按钮状态
        downloadBtn.textContent = originalText
        downloadBtn.disabled = false
      })
      .catch((err) => {
        console.error('生成图片失败:', err)
        alert('生成图片失败，请检查浏览器兼容性。')

        // 恢复预览状态
        // poster.style.transform = originalTransform
        // poster.style.margin = "0"
        downloadBtn.textContent = originalText
        downloadBtn.disabled = false
      })
  })
}
