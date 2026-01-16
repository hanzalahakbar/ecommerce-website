import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineShoppingBag, HiOutlineEye } from 'react-icons/hi'
import { Card, Badge, Button, Modal } from '../../components/common'
import { useAuth } from '../../context/AuthContext'
import { orders } from '../../data/mockData'
import { formatCurrency, formatDateTime, formatStatus, getStatusColor, cn } from '../../utils/helpers'

const OrderHistory = () => {
  const { user } = useAuth()
  const [selectedOrder, setSelectedOrder] = useState(null)

  // Filter orders for current user (for demo, show all if customer)
  const userOrders = user?.role === 'admin'
    ? orders
    : orders.filter(order => order.user.id === user?.id || order.user.email === user?.email)

  // For demo purposes, show all orders for any logged in user
  const displayOrders = userOrders.length > 0 ? userOrders : orders

  if (displayOrders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary-100 mb-6">
            <HiOutlineShoppingBag className="w-10 h-10 text-secondary-400" />
          </div>
          <h1 className="text-2xl font-bold text-secondary-900">No orders yet</h1>
          <p className="mt-2 text-secondary-500">
            You haven't placed any orders yet. Start shopping to see your orders here.
          </p>
          <Link to="/shop">
            <Button className="mt-6">Start Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  const getStatusSteps = (currentStatus) => {
    const allSteps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']
    const cancelledIndex = allSteps.indexOf('cancelled')
    const currentIndex = allSteps.indexOf(currentStatus)

    if (currentStatus === 'cancelled') {
      return allSteps.slice(0, -1).map((step, index) => ({
        name: step,
        status: 'cancelled'
      }))
    }

    return allSteps.map((step, index) => ({
      name: step,
      status: index < currentIndex ? 'completed' : index === currentIndex ? 'current' : 'upcoming'
    }))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">My Orders</h1>

      <div className="space-y-4">
        {displayOrders.map((order) => (
          <Card key={order.id} padding="none">
            <div className="p-6">
              {/* Order header */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-lg font-semibold text-primary-600">{order.orderNumber}</p>
                  <p className="text-sm text-secondary-500">
                    Placed on {formatDateTime(order.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className={getStatusColor(order.status)} size="md">
                    {formatStatus(order.status)}
                  </Badge>
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={HiOutlineEye}
                    onClick={() => setSelectedOrder(order)}
                  >
                    View Details
                  </Button>
                </div>
              </div>

              {/* Order items preview */}
              <div className="flex items-center gap-4 py-4 border-t border-secondary-200">
                <div className="flex -space-x-2">
                  {order.items.slice(0, 3).map((item, index) => (
                    <img
                      key={index}
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg border-2 border-white object-cover"
                    />
                  ))}
                  {order.items.length > 3 && (
                    <div className="w-12 h-12 rounded-lg border-2 border-white bg-secondary-100 flex items-center justify-center">
                      <span className="text-sm font-medium text-secondary-600">
                        +{order.items.length - 3}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-secondary-600">
                    {order.items.length} item(s)
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-secondary-900">
                    {formatCurrency(order.totalAmount)}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Order details modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order ${selectedOrder?.orderNumber}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Status tracker */}
            <div>
              <h4 className="text-sm font-medium text-secondary-500 mb-4">Order Status</h4>
              {selectedOrder.status === 'cancelled' ? (
                <Badge variant="danger" size="md">Order Cancelled</Badge>
              ) : (
                <div className="flex items-center">
                  {getStatusSteps(selectedOrder.status).map((step, index) => (
                    <div key={step.name} className="flex items-center flex-1">
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center',
                          step.status === 'completed' && 'bg-success-500 text-white',
                          step.status === 'current' && 'bg-primary-500 text-white',
                          step.status === 'upcoming' && 'bg-secondary-200 text-secondary-400'
                        )}>
                          {step.status === 'completed' ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-xs font-medium">{index + 1}</span>
                          )}
                        </div>
                        <span className="mt-2 text-xs text-secondary-600 capitalize">{step.name}</span>
                      </div>
                      {index < 4 && (
                        <div className={cn(
                          'flex-1 h-1 mx-2',
                          step.status === 'completed' ? 'bg-success-500' : 'bg-secondary-200'
                        )} />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Items */}
            <div>
              <h4 className="text-sm font-medium text-secondary-500 mb-3">Items Ordered</h4>
              <div className="border border-secondary-200 rounded-lg divide-y divide-secondary-200">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-secondary-900">{item.name}</p>
                      <p className="text-sm text-secondary-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping address */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-secondary-500 mb-2">Shipping Address</h4>
                <p className="text-secondary-900">
                  {selectedOrder.shippingAddress.fullName}<br />
                  {selectedOrder.shippingAddress.street}<br />
                  {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}<br />
                  {selectedOrder.shippingAddress.phone}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-secondary-500 mb-2">Payment</h4>
                <p className="text-secondary-900 capitalize">{selectedOrder.paymentMethod}</p>
                <Badge className={getStatusColor(selectedOrder.paymentStatus)} size="sm">
                  {formatStatus(selectedOrder.paymentStatus)}
                </Badge>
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
                <div className="flex justify-between font-semibold text-lg pt-2 border-t border-secondary-200">
                  <span>Total</span>
                  <span>{formatCurrency(selectedOrder.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default OrderHistory
