import { Link } from 'react-router-dom'
import { HiOutlineTrash, HiMinus, HiPlus } from 'react-icons/hi'
import { formatCurrency, cn } from '../../utils/helpers'
import { useCart } from '../../context/CartContext'

const CartItem = ({ item, className = '' }) => {
  const { updateQuantity, removeItem } = useCart()
  const { product, quantity } = item

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      updateQuantity(product.id, newQuantity)
    }
  }

  return (
    <div className={cn('flex gap-4 py-4', className)}>
      {/* Image */}
      <Link to={`/products/${product.id}`} className="flex-shrink-0">
        <img
          src={product.images[0]?.url || 'https://via.placeholder.com/100'}
          alt={product.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link
          to={`/products/${product.id}`}
          className="font-medium text-secondary-900 hover:text-primary-600 transition-colors line-clamp-2"
        >
          {product.name}
        </Link>
        <p className="text-sm text-secondary-500 mt-1">SKU: {product.sku}</p>
        <p className="text-lg font-bold text-secondary-900 mt-2">
          {formatCurrency(product.price)}
        </p>
      </div>

      {/* Quantity controls */}
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={() => removeItem(product.id)}
          className="p-1 text-secondary-400 hover:text-danger-600 transition-colors"
          aria-label="Remove item"
        >
          <HiOutlineTrash className="w-5 h-5" />
        </button>

        <div className="flex items-center border border-secondary-300 rounded-lg">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
            className="p-2 text-secondary-600 hover:bg-secondary-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <HiMinus className="w-4 h-4" />
          </button>
          <span className="w-12 text-center text-sm font-medium">{quantity}</span>
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= product.stock}
            className="p-2 text-secondary-600 hover:bg-secondary-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <HiPlus className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm font-medium text-secondary-900">
          Total: {formatCurrency(product.price * quantity)}
        </p>
      </div>
    </div>
  )
}

export default CartItem
