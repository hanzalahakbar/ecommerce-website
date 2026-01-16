import { cn } from '../../utils/helpers'
import { HiArrowUp, HiArrowDown } from 'react-icons/hi'

const StatsCard = ({
  title,
  value,
  icon: Icon,
  change,
  changeType = 'increase',
  changePeriod = 'vs last month',
  className = '',
  iconColor = 'primary'
}) => {
  const isPositive = changeType === 'increase'

  const iconColorClasses = {
    primary: 'from-primary-500 to-primary-600 shadow-primary-500/30',
    success: 'from-success-500 to-success-600 shadow-success-500/30',
    warning: 'from-warning-500 to-warning-600 shadow-warning-500/30',
    danger: 'from-danger-500 to-danger-600 shadow-danger-500/30',
    accent: 'from-accent-500 to-accent-600 shadow-accent-500/30'
  }

  return (
    <div className={cn(
      'bg-white rounded-2xl shadow-sm border border-secondary-100 p-6 hover:shadow-md transition-shadow duration-300',
      className
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-secondary-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-secondary-900">{value}</p>
        </div>
        {Icon && (
          <div className={cn(
            'p-3 rounded-xl bg-gradient-to-br shadow-lg',
            iconColorClasses[iconColor] || iconColorClasses.primary
          )}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        )}
      </div>
      {change !== undefined && (
        <div className="mt-4 flex items-center gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-sm font-medium',
              isPositive
                ? 'bg-success-50 text-success-700'
                : 'bg-danger-50 text-danger-700'
            )}
          >
            {isPositive ? (
              <HiArrowUp className="w-3.5 h-3.5" />
            ) : (
              <HiArrowDown className="w-3.5 h-3.5" />
            )}
            {change}%
          </span>
          <span className="text-sm text-secondary-500">{changePeriod}</span>
        </div>
      )}
    </div>
  )
}

export default StatsCard
