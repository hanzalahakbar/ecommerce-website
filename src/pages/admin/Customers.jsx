import { useState, useMemo } from 'react'
import {
  HiOutlineSearch,
  HiOutlineEye,
  HiOutlineMail
} from 'react-icons/hi'
import { Card, Table, Badge, Input, Modal, Pagination } from '../../components/common'
import { users, orders } from '../../data/mockData'
import { formatCurrency, formatDate, formatDateTime, formatStatus, getStatusColor, getInitials } from '../../utils/helpers'

const Customers = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const itemsPerPage = 10

  // Get only customers (not admins) and enrich with order data
  const customers = useMemo(() => {
    return users
      .filter(user => user.role === 'customer')
      .map(customer => {
        const customerOrders = orders.filter(order => order.user.id === customer.id)
        return {
          ...customer,
          orderCount: customerOrders.length,
          totalSpent: customerOrders.reduce((sum, order) => sum + order.totalAmount, 0),
          lastOrder: customerOrders.length > 0
            ? customerOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0]
            : null,
          orders: customerOrders
        }
      })
  }, [])

  // Filter customers
  const filteredCustomers = useMemo(() => {
    return customers.filter(customer =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [customers, searchQuery])

  // Paginate
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage)
  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  // Stats
  const stats = {
    total: customers.length,
    active: customers.filter(c => c.orderCount > 0).length,
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0)
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Customer Management</h1>
        <p className="text-secondary-500">View and manage your customer base</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <p className="text-sm font-medium text-secondary-500">Total Customers</p>
          <p className="mt-1 text-2xl font-bold text-secondary-900">{stats.total}</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-secondary-500">Active Customers</p>
          <p className="mt-1 text-2xl font-bold text-secondary-900">{stats.active}</p>
          <p className="text-xs text-secondary-500 mt-1">Customers with orders</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-secondary-500">Total Customer Revenue</p>
          <p className="mt-1 text-2xl font-bold text-secondary-900">{formatCurrency(stats.totalRevenue)}</p>
        </Card>
      </div>

      {/* Search */}
      <Card padding="default">
        <Input
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={HiOutlineSearch}
          containerClassName="max-w-md"
        />
      </Card>

      {/* Customers table */}
      <Card padding="none">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Customer</Table.Head>
              <Table.Head>Contact</Table.Head>
              <Table.Head align="center">Orders</Table.Head>
              <Table.Head align="right">Total Spent</Table.Head>
              <Table.Head>Last Order</Table.Head>
              <Table.Head>Joined</Table.Head>
              <Table.Head align="center">Action</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {paginatedCustomers.length === 0 ? (
              <Table.Empty colSpan={7}>No customers found</Table.Empty>
            ) : (
              paginatedCustomers.map((customer) => (
                <Table.Row key={customer.id}>
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <span className="text-primary-700 font-semibold">
                          {getInitials(customer.name)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-secondary-900">{customer.name}</p>
                        <Badge
                          variant={customer.isActive ? 'success' : 'default'}
                          size="sm"
                        >
                          {customer.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <p className="text-sm">{customer.email}</p>
                    {customer.phone && (
                      <p className="text-xs text-secondary-500">{customer.phone}</p>
                    )}
                  </Table.Cell>
                  <Table.Cell align="center">
                    <span className="font-medium">{customer.orderCount}</span>
                  </Table.Cell>
                  <Table.Cell align="right">
                    <span className="font-medium">{formatCurrency(customer.totalSpent)}</span>
                  </Table.Cell>
                  <Table.Cell>
                    {customer.lastOrder ? (
                      <div>
                        <p className="text-sm">{customer.lastOrder.orderNumber}</p>
                        <p className="text-xs text-secondary-500">
                          {formatDate(customer.lastOrder.createdAt)}
                        </p>
                      </div>
                    ) : (
                      <span className="text-secondary-400">No orders</span>
                    )}
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-sm text-secondary-500">
                      {formatDate(customer.createdAt)}
                    </span>
                  </Table.Cell>
                  <Table.Cell align="center">
                    <button
                      onClick={() => setSelectedCustomer(customer)}
                      className="p-1.5 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
                      title="View Details"
                    >
                      <HiOutlineEye className="w-4 h-4" />
                    </button>
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table>

        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-secondary-200">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </Card>

      {/* Customer Details Modal */}
      <Modal
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        title="Customer Details"
        size="lg"
      >
        {selectedCustomer && (
          <div className="space-y-6">
            {/* Customer info */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-700 font-bold text-xl">
                  {getInitials(selectedCustomer.name)}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-secondary-900">{selectedCustomer.name}</h3>
                <p className="text-secondary-500">{selectedCustomer.email}</p>
                {selectedCustomer.phone && (
                  <p className="text-secondary-500">{selectedCustomer.phone}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-sm text-secondary-500">Customer since</p>
                <p className="font-medium">{formatDate(selectedCustomer.createdAt)}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card padding="sm" className="text-center">
                <p className="text-2xl font-bold text-secondary-900">{selectedCustomer.orderCount}</p>
                <p className="text-sm text-secondary-500">Total Orders</p>
              </Card>
              <Card padding="sm" className="text-center">
                <p className="text-2xl font-bold text-secondary-900">{formatCurrency(selectedCustomer.totalSpent)}</p>
                <p className="text-sm text-secondary-500">Total Spent</p>
              </Card>
              <Card padding="sm" className="text-center">
                <p className="text-2xl font-bold text-secondary-900">
                  {selectedCustomer.orderCount > 0
                    ? formatCurrency(selectedCustomer.totalSpent / selectedCustomer.orderCount)
                    : '$0'
                  }
                </p>
                <p className="text-sm text-secondary-500">Avg. Order Value</p>
              </Card>
            </div>

            {/* Address */}
            {selectedCustomer.address?.street && (
              <div>
                <h4 className="text-sm font-medium text-secondary-500 mb-2">Address</h4>
                <p className="text-secondary-900">
                  {selectedCustomer.address.street}<br />
                  {selectedCustomer.address.city}, {selectedCustomer.address.state} {selectedCustomer.address.zipCode}<br />
                  {selectedCustomer.address.country}
                </p>
              </div>
            )}

            {/* Order history */}
            <div>
              <h4 className="text-sm font-medium text-secondary-500 mb-3">Order History</h4>
              {selectedCustomer.orders.length === 0 ? (
                <p className="text-secondary-400 text-center py-4">No orders yet</p>
              ) : (
                <div className="border border-secondary-200 rounded-lg divide-y divide-secondary-200">
                  {selectedCustomer.orders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4">
                      <div>
                        <p className="font-medium text-primary-600">{order.orderNumber}</p>
                        <p className="text-sm text-secondary-500">{formatDateTime(order.createdAt)}</p>
                      </div>
                      <div className="text-center">
                        <Badge className={getStatusColor(order.status)} size="sm">
                          {formatStatus(order.status)}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(order.totalAmount)}</p>
                        <p className="text-sm text-secondary-500">{order.items.length} item(s)</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Customers
