import { cn } from '#/lib/utils.ts'

export function LoadingText({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) {
  return <p className={cn('text-gray-500', className)}>{children}</p>
}
