import { Link } from 'react-router-dom'
import { HiOutlineShoppingBag, HiOutlineArrowRight } from 'react-icons/hi'
import { Button, Card } from '../../components/common'
import CartItem from '../../components/features/CartItem'
import { useCart } from '../../context/CartContext'
import { formatCurrency } from '../../utils/helpers'

const Cart = () => {
  const { items, getSubtotal, getTax, getShipping, getTotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary-100 mb-6">
            <HiOutlineShoppingBag className="w-10 h-10 text-secondary-400" />
          </div>
          <h1 className="text-2xl font-bold text-secondary-900">Your cart is empty</h1>
          <p className="mt-2 text-secondary-500">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Link to="/shop">
            <Button className="mt-6" icon={HiOutlineArrowRight} iconPosition="right">
              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const subtotal = getSubtotal()
  const tax = getTax()
  const shipping = getShipping()
  const total = getTotal()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <span className="text-secondary-500">{items.length} item(s) in cart</span>
              <button
                onClick={clearCart}
                className="text-sm text-danger-600 hover:text-danger-700"
              >
                Clear cart
              </button>
            </div>
            <div className="divide-y divide-secondary-200">
              {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>
          </Card>

          <div className="mt-6 flex justify-between items-center">
            <Link to="/shop" className="text-primary-600 hover:text-primary-700 font-medium">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order summary */}
        <div>
          <Card className="sticky top-24">
            <h2 className="text-lg font-semibold text-secondary-900 mb-4">Order Summary</h2>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-secondary-500">Subtotal</span>
                <span className="text-secondary-900">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary-500">Tax (10%)</span>
                <span className="text-secondary-900">{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary-500">Shipping</span>
                <span className="text-secondary-900">
                  {shipping === 0 ? (
                    <span className="text-success-600">Free</span>
                  ) : (
                    formatCurrency(shipping)
                  )}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-secondary-400">
                  Free shipping on orders over $100
                </p>
              )}
              <div className="border-t border-secondary-200 pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-secondary-900">Total</span>
                  <span className="text-xl font-bold text-secondary-900">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
            </div>

            <Link to="/checkout" className="block mt-6">
              <Button fullWidth size="lg">
                Proceed to Checkout
                <HiOutlineArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>

            {/* Security badge */}
            <div className="mt-6 p-4 bg-secondary-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-secondary-600">
                <svg className="w-5 h-5 text-success-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Secure checkout with SSL encryption
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Cart
