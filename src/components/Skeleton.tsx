interface SkeletonProps {
  className?: string
  circle?: boolean
}

export function Skeleton({ className = '', circle }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 ${circle ? 'rounded-full' : 'rounded'} ${className}`}
      aria-hidden
    />
  )
}
