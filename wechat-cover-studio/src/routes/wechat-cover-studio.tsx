import { createFileRoute } from '@tanstack/react-router'
import { WechatCoverStudio } from '../components/WechatCoverStudio'

export const Route = createFileRoute('/wechat-cover-studio')({
  component: WechatCoverStudio,
})
