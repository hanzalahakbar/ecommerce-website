import { NavLink } from 'react-router-dom'
import { cn } from '../../utils/helpers'
import {
  HiOutlineHome,
  HiOutlineShoppingBag,
  HiOutlineCube,
  HiOutlineClipboardList,
  HiOutlineUsers,
  HiOutlineChartBar,
  HiOutlineCog,
  HiOutlineLogout
} from 'react-icons/hi'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: HiOutlineHome },
  { name: 'Products', href: '/admin/products', icon: HiOutlineShoppingBag },
  { name: 'Inventory', href: '/admin/inventory', icon: HiOutlineCube },
  { name: 'Orders', href: '/admin/orders', icon: HiOutlineClipboardList },
  { name: 'Customers', href: '/admin/customers', icon: HiOutlineUsers },
  { name: 'Analytics', href: '/admin/analytics', icon: HiOutlineChartBar },
]

const Sidebar = ({ isOpen, onClose }) => {
  const { logout, user } = useAuth()

  const linkClasses = ({ isActive }) => cn(
    'flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200',
    isActive
      ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-600/30'
      : 'text-secondary-400 hover:bg-secondary-800 hover:text-white'
  )

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full w-72 bg-secondary-950 transition-transform lg:translate-x-0 lg:static lg:z-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 h-16 px-6 border-b border-secondary-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-600/20">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <div>
            <span className="font-bold text-lg text-white">Buyerable</span>
            <span className="block text-xs text-secondary-500">Admin Dashboard</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-secondary-500 uppercase tracking-wider px-4 mb-4">
            Main Menu
          </div>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={linkClasses}
              onClick={onClose}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* User section */}
        <div className="border-t border-secondary-800 p-4">
          <div className="flex items-center gap-3 mb-4 p-3 rounded-xl bg-secondary-900">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-md">
              <span className="text-white font-semibold">
                {user?.name?.charAt(0) || 'A'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.name || 'Admin User'}
              </p>
              <p className="text-xs text-secondary-400 truncate">
                {user?.email || 'admin@erp.com'}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-secondary-400 hover:text-danger-400 hover:bg-secondary-900 rounded-xl transition-all duration-200"
          >
            <HiOutlineLogout className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
