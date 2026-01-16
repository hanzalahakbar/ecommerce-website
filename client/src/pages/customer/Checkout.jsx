import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { HiOutlineCheck, HiOutlineCreditCard, HiOutlineTruck } from 'react-icons/hi'
import { Button, Card, Input, Select } from '../../components/common'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { formatCurrency, generateId } from '../../utils/helpers'
import toast from 'react-hot-toast'

const Checkout = () => {
  const navigate = useNavigate()
  const { items, getSubtotal, getTax, getShipping, getTotal, clearCart } = useCart()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: 'USA',
    paymentMethod: 'card'
  })

  const [errors, setErrors] = useState({})

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-secondary-900">Your cart is empty</h1>
        <Link to="/shop">
          <Button className="mt-4">Continue Shopping</Button>
        </Link>
      </div>
    )
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.fullName) newErrors.fullName = 'Name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    if (!formData.phone) newErrors.phone = 'Phone is required'
    if (!formData.street) newErrors.street = 'Address is required'
    if (!formData.city) newErrors.city = 'City is required'
    if (!formData.state) newErrors.state = 'State is required'
    if (!formData.zipCode) newErrors.zipCode = 'ZIP code is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)

    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    const newOrderNumber = `ORD-${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`
    setOrderNumber(newOrderNumber)
    setOrderPlaced(true)
    clearCart()
    setLoading(false)

    toast.success('Order placed successfully!')
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // Order success view
  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success-100 mb-6">
          <HiOutlineCheck className="w-10 h-10 text-success-600" />
        </div>
        <h1 className="text-3xl font-bold text-secondary-900">Order Confirmed!</h1>
        <p className="mt-4 text-lg text-secondary-600">
          Thank you for your order. Your order number is:
        </p>
        <p className="mt-2 text-2xl font-bold text-primary-600">{orderNumber}</p>
        <p className="mt-4 text-secondary-500">
          We've sent a confirmation email to {formData.email}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/orders">
            <Button>View My Orders</Button>
          </Link>
          <Link to="/shop">
            <Button variant="secondary">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  const subtotal = getSubtotal()
  const tax = getTax()
  const shipping = getShipping()
  const total = getTotal()

  const stateOptions = [
    { value: '', label: 'Select State' },
    { value: 'AL', label: 'Alabama' },
    { value: 'AK', label: 'Alaska' },
    { value: 'AZ', label: 'Arizona' },
    { value: 'CA', label: 'California' },
    { value: 'CO', label: 'Colorado' },
    { value: 'FL', label: 'Florida' },
    { value: 'GA', label: 'Georgia' },
    { value: 'IL', label: 'Illinois' },
    { value: 'NY', label: 'New York' },
    { value: 'TX', label: 'Texas' },
    { value: 'WA', label: 'Washington' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping info */}
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary-50">
                  <HiOutlineTruck className="w-5 h-5 text-primary-600" />
                </div>
                <h2 className="text-lg font-semibold text-secondary-900">Shipping Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  error={errors.fullName}
                  required
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />
                <Input
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  required
                />
                <div className="md:col-span-2">
                  <Input
                    label="Street Address"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    error={errors.street}
                    required
                  />
                </div>
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  error={errors.city}
                  required
                />
                <Select
                  label="State"
                  name="state"
                  options={stateOptions}
                  value={formData.state}
                  onChange={handleChange}
                  error={errors.state}
                  required
                />
                <Input
                  label="ZIP Code"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  error={errors.zipCode}
                  required
                />
              </div>
            </Card>

            {/* Payment method */}
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary-50">
                  <HiOutlineCreditCard className="w-5 h-5 text-primary-600" />
                </div>
                <h2 className="text-lg font-semibold text-secondary-900">Payment Method</h2>
              </div>

              <div className="space-y-3">
                {[
                  { value: 'card', label: 'Credit/Debit Card', desc: 'Pay securely with your card' },
                  { value: 'paypal', label: 'PayPal', desc: 'Pay with your PayPal account' },
                  { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive' }
                ].map((method) => (
                  <label
                    key={method.value}
                    className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.paymentMethod === method.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-secondary-200 hover:border-secondary-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.value}
                      checked={formData.paymentMethod === method.value}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary-600"
                    />
                    <div>
                      <p className="font-medium text-secondary-900">{method.label}</p>
                      <p className="text-sm text-secondary-500">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {formData.paymentMethod === 'card' && (
                <div className="mt-6 p-4 bg-secondary-50 rounded-lg">
                  <p className="text-sm text-secondary-500">
                    This is a demo. In production, a secure payment form would appear here.
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Order summary */}
          <div>
            <Card className="sticky top-24">
              <h2 className="text-lg font-semibold text-secondary-900 mb-4">Order Summary</h2>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <img
                      src={item.product.images[0]?.url}
                      alt={item.product.name}
                      className="w-16 h-16 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-secondary-900 truncate">
                        {item.product.name}
                      </p>
                      <p className="text-sm text-secondary-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">
                      {formatCurrency(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-secondary-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500">Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500">Tax</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-500">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg pt-2 border-t border-secondary-200">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              <Button
                type="submit"
                fullWidth
                size="lg"
                className="mt-6"
                loading={loading}
              >
                {loading ? 'Processing...' : `Pay ${formatCurrency(total)}`}
              </Button>

              <p className="mt-4 text-xs text-secondary-500 text-center">
                By placing your order, you agree to our Terms of Service and Privacy Policy.
              </p>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Checkout
