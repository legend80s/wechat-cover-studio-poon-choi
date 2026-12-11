import { useEffect, useState } from 'react'

export function useVisualViewportScale() {
  const [scale, setScale] = useState(1)
  const [csrReady, setCsrReady] = useState(false)

  useEffect(() => {
    setCsrReady(true)
    setScale(window.devicePixelRatio)

    const handleResize = () => {
      const currentScale = window.devicePixelRatio
      setScale(currentScale)
    }

    const viewport = window.visualViewport!
    viewport.addEventListener('resize', handleResize)

    return () => {
      viewport.removeEventListener('resize', handleResize)
    }
  }, [])

  return { scale, csrReady }
}
