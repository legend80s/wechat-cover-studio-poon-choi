/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
/** biome-ignore-all lint/suspicious/useIterableCallbackReturn: <explanation> */
/** biome-ignore-all lint/a11y/noStaticElementInteractions: <explanation> */
/** biome-ignore-all lint/a11y/useKeyWithClickEvents: <explanation> */
/** biome-ignore-all lint/complexity/useOptionalChain: <explanation> */
/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
import { createFileRoute } from '@tanstack/react-router'
import { WechatCoverStudio } from '../components/WechatCoverStudio'

export const Route = createFileRoute('/')({
  component: WechatCoverStudio,
})
