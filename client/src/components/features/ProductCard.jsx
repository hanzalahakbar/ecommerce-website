import { Link } from 'react-router-dom'
import { HiOutlineShoppingCart, HiOutlineHeart } from 'react-icons/hi'
import { formatCurrency, calculateDiscount, cn } from '../../utils/helpers'
import { useCart } from '../../context/CartContext'
import Badge from '../common/Badge'
import toast from 'react-hot-toast'

const ProductCard = ({ product, className = '' }) => {
  const { addItem } = useCart()

  const discount = calculateDiscount(product.comparePrice, product.price)
  const isOutOfStock = product.status === 'out_of_stock' || product.stock === 0

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (isOutOfStock) {
      toast.error('This product is out of stock')
      return
    }

    addItem(product, 1)
    toast.success(`${product.name} added to cart`)
  }

  return (
    <Link
      to={`/products/${product.id}`}
      className={cn(
        'group block bg-white rounded-2xl shadow-sm border border-secondary-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
        className
      )}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-secondary-50">
        <img
          src={product.images[0]?.url || 'https://via.placeholder.com/400'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discount > 0 && (
            <span className="px-2.5 py-1 text-xs font-bold text-white bg-gradient-to-r from-danger-500 to-danger-600 rounded-lg shadow-lg shadow-danger-500/30">
              -{discount}%
            </span>
          )}
          {product.featured && (
            <span className="px-2.5 py-1 text-xs font-bold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg shadow-lg shadow-primary-500/30">
              Featured
            </span>
          )}
          {isOutOfStock && (
            <span className="px-2.5 py-1 text-xs font-bold text-white bg-secondary-800 rounded-lg">
              Out of Stock
            </span>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toast.success('Added to wishlist')
            }}
            className="p-2.5 bg-white rounded-xl shadow-lg hover:bg-danger-50 hover:text-danger-500 transition-colors"
          >
            <HiOutlineHeart className="w-5 h-5" />
          </button>
        </div>

        {/* Add to cart button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={cn(
              'w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300',
              isOutOfStock
                ? 'bg-secondary-300 text-secondary-500 cursor-not-allowed'
                : 'bg-white text-secondary-900 hover:bg-primary-500 hover:text-white shadow-lg'
            )}
          >
            <HiOutlineShoppingCart className="w-5 h-5" />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="p-5">
        <p className="text-xs font-medium text-primary-600 mb-2 uppercase tracking-wide">
          {product.category?.name}
        </p>
        <h3 className="font-semibold text-secondary-900 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-secondary-900">
            {formatCurrency(product.price)}
          </span>
          {product.comparePrice && (
            <span className="text-sm text-secondary-400 line-through">
              {formatCurrency(product.comparePrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default ProductCard
