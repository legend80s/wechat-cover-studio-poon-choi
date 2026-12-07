import type { Layout } from '#/components/LayoutPicker'
import { config } from './config'

const { COVER_W, COVER_H } = config

export type FitMode = 'cover' | 'contain'

export type Cell = {
  x: number
  y: number
  w: number
  h: number
}

export const drawImageToCell = (
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cell: Cell,
  scale: number,
  fitMode: FitMode,
) => {
  if (fitMode === 'contain') drawContain(ctx, img, cell, scale)
  else drawCover(ctx, img, cell, scale)
}

const drawContain: typeof drawCover = (ctx, img, cell, scale = 1) => {
  const cx = cell.x * scale,
    cy = cell.y * scale
  const cw = cell.w * scale,
    ch = cell.h * scale
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  if (!iw || !ih) return
  const cellRatio = cw / ch,
    imgRatio = iw / ih
  let dw: number, dh: number
  if (imgRatio > cellRatio) {
    dw = cw
    dh = cw / imgRatio
  } else {
    dh = ch
    dw = ch * imgRatio
  }
  const dx = cx + (cw - dw) / 2
  const dy = cy + (ch - dh) / 2
  ctx.drawImage(img, 0, 0, iw, ih, dx, dy, dw, dh)
}

// ---------- Draw one image cover-cropped (center) into a rect on target ctx ----------
function drawCover(
  targetCtx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cell: Cell,
  scale = 1,
): void {
  const cx = cell.x * scale,
    cy = cell.y * scale
  const cw = cell.w * scale,
    ch = cell.h * scale

  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  if (!iw || !ih) return

  const cellRatio = cw / ch
  const imgRatio = iw / ih

  let sx: number, sy: number, sw: number, sh: number
  if (imgRatio > cellRatio) {
    // image wider than cell → crop sides
    sh = ih
    sw = ih * cellRatio
    sx = (iw - sw) / 2
    sy = 0
  } else {
    // image taller than cell → crop top/bottom
    sw = iw
    sh = iw / cellRatio
    sx = 0
    sy = (ih - sh) / 2
  }
  targetCtx.drawImage(img, sx, sy, sw, sh, cx, cy, cw, ch)
}

// ---------- Layout: cell rects for n images ----------
// Returns array of {x,y,w,h} in cover coordinates, one per image (may be fewer
// than total cells when n is odd on a grid — e.g. 5 in 3×2 leaves one blank).
export function getCells(n: number, gapWidth: number, layout: Layout): Cell[] {
  const W = COVER_W,
    H = COVER_H

  // Build raw grid cells, then inset each by G/2 on shared edges.
  // Outer edges are not inset (no outer margin).
  let cols: number
  let rows: number
  let raw: (Cell & { col: number; row: number })[] = []

  if (n <= 1) {
    return [{ x: 0, y: 0, w: W, h: H }]
  } else if (n === 2) {
    // cols = 2
    // rows = 1
    if (layout === 'side-by-side') {
      cols = 2
      rows = 1
      // const w = W / 2
      // return [
      //   { x: 0, y: 0, w, h: H },
      //   { x: w, y: 0, w, h: H },
      // ]
    } else {
      cols = 1
      rows = 2
      const h = H / 2
      // return [
      //   { x: 0, y: 0, w: W, h },
      //   { x: 0, y: h, w: W, h },
      // ]
    }
  } else if (n === 3) {
    // cols = 3
    // rows = 1
    if (layout === 'side-by-side') {
      cols = 3
      rows = 1
      // const w = W / 3
      // return [
      //   { x: 0, y: 0, w, h: H },
      //   { x: w, y: 0, w, h: H },
      //   { x: w * 2, y: 0, w, h: H },
      // ]
    } else {
      cols = 1
      rows = 3
      // 上中下三等分，取整分配余数 (Q7)
      // const h1 = Math.round(H / 3)
      // const h2 = Math.round(H / 3)
      // const h3 = H - h1 - h2
      // return [
      //   { x: 0, y: 0, w: W, h: h1 },
      //   { x: 0, y: h1, w: W, h: h2 },
      //   { x: 0, y: h1 + h2, w: W, h: h3 },
      // ]
    }
  } else if (n === 4) {
    cols = 2
    rows = 2
  } else {
    cols = 3
    rows = 2 // 5 or 6
  }

  // Raw equal cells
  const cw = W / cols
  const ch = H / rows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      raw.push({ x: c * cw, y: r * ch, w: cw, h: ch, col: c, row: r })
    }
  }

  // For 5 images, drop the last cell (bottom-right) — leave blank.
  if (n === 5) raw = raw.slice(0, 5)

  // Inset each cell by G/2 on edges shared with a neighbor.
  return raw.map((cell) => {
    const left = cell.col > 0 ? gapWidth / 2 : 0
    const right = cell.col < cols - 1 ? gapWidth / 2 : 0
    const top = cell.row > 0 ? gapWidth / 2 : 0
    const bottom = cell.row < rows - 1 ? gapWidth / 2 : 0
    return {
      x: cell.x + left,
      y: cell.y + top,
      w: cell.w - left - right,
      h: cell.h - top - bottom,
    }
  })
}
