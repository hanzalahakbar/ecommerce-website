import { useState, useMemo } from 'react'
import {
  HiOutlineSearch,
  HiOutlineEye,
  HiOutlinePrinter,
  HiOutlineCheck
} from 'react-icons/hi'
import { Card, Table, Badge, Button, Input, Select, Modal, Pagination } from '../../components/common'
import { orders as initialOrders } from '../../data/mockData'
import { formatCurrency, formatDateTime, formatStatus, getStatusColor, cn } from '../../utils/helpers'
import toast from 'react-hot-toast'

const Orders = () => {
  const [orders, setOrders] = useState(initialOrders)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const itemsPerPage = 10

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           order.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           order.user.email.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = !statusFilter || order.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [orders, searchQuery, statusFilter])

  // Paginate
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId
        ? {
            ...order,
            status: newStatus,
            statusHistory: [
              ...order.statusHistory,
              { status: newStatus, date: new Date().toISOString() }
            ]
          }
        : order
    ))

    if (selectedOrder?.id === orderId) {
      setSelectedOrder(prev => ({
        ...prev,
        status: newStatus,
        statusHistory: [
          ...prev.statusHistory,
          { status: newStatus, date: new Date().toISOString() }
        ]
      }))
    }

    toast.success(`Order status updated to ${formatStatus(newStatus)}`)
  }

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ]

  const getNextStatus = (currentStatus) => {
    const flow = {
      pending: 'confirmed',
      confirmed: 'processing',
      processing: 'shipped',
      shipped: 'delivered'
    }
    return flow[currentStatus]
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Order Management</h1>
        <p className="text-secondary-500">View and manage customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => {
          const count = orders.filter(o => o.status === status).length
          return (
            <Card key={status} padding="sm" className="text-center">
              <p className="text-xs font-medium text-secondary-500 uppercase">{status}</p>
              <p className="mt-1 text-2xl font-bold text-secondary-900">{count}</p>
            </Card>
          )
        })}
      </div>

      {/* Filters */}
      <Card padding="default">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by order #, customer name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={HiOutlineSearch}
            />
          </div>
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            containerClassName="w-48"
          />
        </div>
      </Card>

      {/* Orders table */}
      <Card padding="none">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Order</Table.Head>
              <Table.Head>Customer</Table.Head>
              <Table.Head>Items</Table.Head>
              <Table.Head>Date</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head>Payment</Table.Head>
              <Table.Head align="right">Total</Table.Head>
              <Table.Head align="center">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {paginatedOrders.length === 0 ? (
              <Table.Empty colSpan={8}>No orders found</Table.Empty>
            ) : (
              paginatedOrders.map((order) => (
                <Table.Row key={order.id}>
                  <Table.Cell>
                    <span className="font-medium text-primary-600">{order.orderNumber}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <div>
                      <p className="font-medium text-secondary-900">{order.user.name}</p>
                      <p className="text-xs text-secondary-500">{order.user.email}</p>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-secondary-600">{order.items.length} item(s)</span>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-secondary-500 text-sm">{formatDateTime(order.createdAt)}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge className={getStatusColor(order.status)} size="sm">
                      {formatStatus(order.status)}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge className={getStatusColor(order.paymentStatus)} size="sm">
                      {formatStatus(order.paymentStatus)}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell align="right">
                    <span className="font-medium">{formatCurrency(order.totalAmount)}</span>
                  </Table.Cell>
                  <Table.Cell align="center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
                        title="View Details"
                      >
                        <HiOutlineEye className="w-4 h-4" />
                      </button>
                      {getNextStatus(order.status) && (
                        <button
                          onClick={() => handleStatusUpdate(order.id, getNextStatus(order.status))}
                          className="p-1.5 text-secondary-600 hover:text-success-600 hover:bg-success-50 rounded transition-colors"
                          title={`Mark as ${formatStatus(getNextStatus(order.status))}`}
                        >
                          <HiOutlineCheck className="w-4 h-4" />
                        </button>
                      )}
                    </div>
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

      {/* Order Details Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order ${selectedOrder?.orderNumber}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Status and actions */}
            <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-sm text-secondary-500">Status:</span>
                <Badge className={getStatusColor(selectedOrder.status)} size="md">
                  {formatStatus(selectedOrder.status)}
                </Badge>
              </div>
              {getNextStatus(selectedOrder.status) && (
                <Button
                  size="sm"
                  onClick={() => handleStatusUpdate(selectedOrder.id, getNextStatus(selectedOrder.status))}
                >
                  Mark as {formatStatus(getNextStatus(selectedOrder.status))}
                </Button>
              )}
            </div>

            {/* Customer info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-secondary-500 mb-2">Customer</h4>
                <p className="font-medium text-secondary-900">{selectedOrder.user.name}</p>
                <p className="text-sm text-secondary-600">{selectedOrder.user.email}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-secondary-500 mb-2">Shipping Address</h4>
                <p className="text-sm text-secondary-900">
                  {selectedOrder.shippingAddress.fullName}<br />
                  {selectedOrder.shippingAddress.street}<br />
                  {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}<br />
                  {selectedOrder.shippingAddress.phone}
                </p>
              </div>
            </div>

            {/* Order items */}
            <div>
              <h4 className="text-sm font-medium text-secondary-500 mb-3">Order Items</h4>
              <div className="border border-secondary-200 rounded-lg divide-y divide-secondary-200">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-secondary-900">{item.name}</p>
                      <p className="text-sm text-secondary-500">SKU: {item.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(item.price)} × {item.quantity}</p>
                      <p className="text-sm text-secondary-500">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order summary */}
            <div className="border-t border-secondary-200 pt-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500">Subtotal</span>
                  <span>{formatCurrency(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500">Tax</span>
                  <span>{formatCurrency(selectedOrder.tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500">Shipping</span>
                  <span>{selectedOrder.shippingCost === 0 ? 'Free' : formatCurrency(selectedOrder.shippingCost)}</span>
                </div>
                <div className="flex justify-between font-medium text-lg pt-2 border-t border-secondary-200">
                  <span>Total</span>
                  <span>{formatCurrency(selectedOrder.totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* Status history */}
            <div>
              <h4 className="text-sm font-medium text-secondary-500 mb-3">Status History</h4>
              <div className="space-y-3">
                {selectedOrder.statusHistory.map((history, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={cn(
                      'w-2 h-2 rounded-full',
                      index === selectedOrder.statusHistory.length - 1 ? 'bg-primary-500' : 'bg-secondary-300'
                    )} />
                    <span className="text-sm font-medium">{formatStatus(history.status)}</span>
                    <span className="text-sm text-secondary-500">{formatDateTime(history.date)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Orders
