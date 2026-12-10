import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tietu-poster')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/tietu-poster"!</div>
}
