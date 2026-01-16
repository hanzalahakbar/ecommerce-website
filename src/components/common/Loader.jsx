import { cn } from '../../utils/helpers'

const sizes = {
  sm: 'w-4 h-4',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16'
}

const Spinner = ({ size = 'md', className = '' }) => (
  <svg
    className={cn('animate-spin text-primary-600', sizes[size], className)}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
)

const Skeleton = ({ className = '', variant = 'text' }) => {
  const variants = {
    text: 'h-4 w-full',
    circular: 'rounded-full',
    rectangular: 'rounded-md'
  }

  return (
    <div
      className={cn(
        'animate-pulse bg-secondary-200',
        variants[variant],
        className
      )}
    />
  )
}

const PageLoader = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white/80 z-50">
    <div className="text-center">
      <Spinner size="lg" />
      <p className="mt-4 text-secondary-600">Loading...</p>
    </div>
  </div>
)

const ContentLoader = ({ text = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-12">
    <Spinner size="lg" />
    <p className="mt-4 text-secondary-600">{text}</p>
  </div>
)

const CardSkeleton = () => (
  <div className="bg-white rounded-lg shadow-sm border border-secondary-200 p-6 space-y-4">
    <Skeleton className="h-6 w-1/3" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <div className="flex gap-2">
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-8 w-20" />
    </div>
  </div>
)

const TableSkeleton = ({ rows = 5, columns = 4 }) => (
  <div className="overflow-x-auto rounded-lg border border-secondary-200">
    <table className="min-w-full divide-y divide-secondary-200">
      <thead className="bg-secondary-50">
        <tr>
          {Array.from({ length: columns }).map((_, i) => (
            <th key={i} className="px-6 py-3">
              <Skeleton className="h-4 w-20" />
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-secondary-200">
        {Array.from({ length: rows }).map((_, i) => (
          <tr key={i}>
            {Array.from({ length: columns }).map((_, j) => (
              <td key={j} className="px-6 py-4">
                <Skeleton className="h-4 w-full" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export { Spinner, Skeleton, PageLoader, ContentLoader, CardSkeleton, TableSkeleton }
export default { Spinner, Skeleton, PageLoader, ContentLoader, CardSkeleton, TableSkeleton }
