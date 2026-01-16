import { cn } from '../../utils/helpers'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  showPageNumbers = true,
  className = ''
}) => {
  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2))
    let end = Math.min(totalPages, start + maxVisible - 1)

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1)
    }

    if (start > 1) {
      pages.push(1)
      if (start > 2) pages.push('...')
    }

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('...')
      pages.push(totalPages)
    }

    return pages
  }

  const buttonClasses = (disabled, active = false) => cn(
    'inline-flex items-center justify-center w-10 h-10 text-sm font-medium rounded-md transition-colors',
    disabled && 'opacity-50 cursor-not-allowed',
    active
      ? 'bg-primary-600 text-white'
      : 'text-secondary-700 hover:bg-secondary-100 border border-secondary-300'
  )

  return (
    <nav className={cn('flex items-center justify-center gap-1', className)}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={buttonClasses(currentPage === 1)}
        aria-label="Previous page"
      >
        <HiChevronLeft className="w-5 h-5" />
      </button>

      {showPageNumbers && getPageNumbers().map((page, index) => (
        page === '...' ? (
          <span key={`ellipsis-${index}`} className="px-3 py-2 text-secondary-500">
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={buttonClasses(false, page === currentPage)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        )
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={buttonClasses(currentPage === totalPages)}
        aria-label="Next page"
      >
        <HiChevronRight className="w-5 h-5" />
      </button>
    </nav>
  )
}

export default Pagination
