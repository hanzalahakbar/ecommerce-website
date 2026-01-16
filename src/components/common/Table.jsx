import { cn } from '../../utils/helpers'
import { HiChevronUp, HiChevronDown } from 'react-icons/hi'

const Table = ({ children, className = '' }) => (
  <div className={cn('overflow-x-auto rounded-lg border border-secondary-200', className)}>
    <table className="min-w-full divide-y divide-secondary-200">
      {children}
    </table>
  </div>
)

const TableHeader = ({ children, className = '' }) => (
  <thead className={cn('bg-secondary-50', className)}>
    {children}
  </thead>
)

const TableBody = ({ children, className = '' }) => (
  <tbody className={cn('bg-white divide-y divide-secondary-200', className)}>
    {children}
  </tbody>
)

const TableRow = ({ children, className = '', onClick, selected = false }) => (
  <tr
    onClick={onClick}
    className={cn(
      'transition-colors',
      onClick && 'cursor-pointer hover:bg-secondary-50',
      selected && 'bg-primary-50',
      className
    )}
  >
    {children}
  </tr>
)

const TableHead = ({
  children,
  className = '',
  sortable = false,
  sorted = null,
  onSort,
  align = 'left'
}) => {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  return (
    <th
      onClick={sortable ? onSort : undefined}
      className={cn(
        'px-6 py-3 text-xs font-medium text-secondary-500 uppercase tracking-wider',
        alignClasses[align],
        sortable && 'cursor-pointer hover:bg-secondary-100 select-none',
        className
      )}
    >
      <div className={cn('flex items-center gap-1', align === 'right' && 'justify-end')}>
        {children}
        {sortable && (
          <span className="flex flex-col">
            <HiChevronUp
              className={cn(
                'w-3 h-3 -mb-1',
                sorted === 'asc' ? 'text-primary-600' : 'text-secondary-300'
              )}
            />
            <HiChevronDown
              className={cn(
                'w-3 h-3',
                sorted === 'desc' ? 'text-primary-600' : 'text-secondary-300'
              )}
            />
          </span>
        )}
      </div>
    </th>
  )
}

const TableCell = ({ children, className = '', align = 'left' }) => {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  return (
    <td className={cn('px-6 py-4 whitespace-nowrap text-sm text-secondary-900', alignClasses[align], className)}>
      {children}
    </td>
  )
}

const TableEmpty = ({ children, colSpan = 1 }) => (
  <tr>
    <td colSpan={colSpan} className="px-6 py-12 text-center text-secondary-500">
      {children || 'No data available'}
    </td>
  </tr>
)

Table.Header = TableHeader
Table.Body = TableBody
Table.Row = TableRow
Table.Head = TableHead
Table.Cell = TableCell
Table.Empty = TableEmpty

export default Table
