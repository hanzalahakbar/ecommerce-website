import { cn } from '../../utils/helpers'

const Card = ({
  children,
  className = '',
  padding = 'default',
  hover = false,
  onClick,
  ...props
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8'
  }

  const classes = cn(
    'bg-white rounded-2xl shadow-sm border border-secondary-100',
    paddingClasses[padding],
    hover && 'transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer',
    onClick && 'cursor-pointer',
    className
  )

  return (
    <div className={classes} onClick={onClick} {...props}>
      {children}
    </div>
  )
}

const CardHeader = ({ children, className = '' }) => (
  <div className={cn('mb-6', className)}>
    {children}
  </div>
)

const CardTitle = ({ children, className = '' }) => (
  <h3 className={cn('text-lg font-bold text-secondary-900', className)}>
    {children}
  </h3>
)

const CardDescription = ({ children, className = '' }) => (
  <p className={cn('text-sm text-secondary-500 mt-1', className)}>
    {children}
  </p>
)

const CardContent = ({ children, className = '' }) => (
  <div className={className}>
    {children}
  </div>
)

const CardFooter = ({ children, className = '' }) => (
  <div className={cn('mt-6 pt-6 border-t border-secondary-100', className)}>
    {children}
  </div>
)

Card.Header = CardHeader
Card.Title = CardTitle
Card.Description = CardDescription
Card.Content = CardContent
Card.Footer = CardFooter

export default Card
