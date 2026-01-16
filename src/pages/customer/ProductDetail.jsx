import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  HiOutlineShoppingCart,
  HiOutlineHeart,
  HiOutlineShare,
  HiOutlineMinus,
  HiOutlinePlus,
  HiOutlineCheck,
  HiOutlineTruck,
  HiOutlineRefresh,
  HiOutlineShieldCheck
} from 'react-icons/hi'
import { Button, Badge } from '../../components/common'
import ProductCard from '../../components/features/ProductCard'
import { products } from '../../data/mockData'
import { formatCurrency, calculateDiscount, cn } from '../../utils/helpers'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  const product = products.find(p => p.id === id)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-secondary-900">Product not found</h1>
        <p className="mt-2 text-secondary-500">The product you're looking for doesn't exist.</p>
        <Link to="/shop">
          <Button className="mt-4">Back to Shop</Button>
        </Link>
      </div>
    )
  }

  const discount = calculateDiscount(product.comparePrice, product.price)
  const isOutOfStock = product.status === 'out_of_stock' || product.stock === 0
  const isLowStock = product.stock > 0 && product.stock <= product.lowStockThreshold

  // Related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.category.id === product.category.id && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    if (isOutOfStock) {
      toast.error('This product is out of stock')
      return
    }
    addItem(product, quantity)
    toast.success(`${quantity} ${quantity > 1 ? 'items' : 'item'} added to cart`)
  }

  const handleBuyNow = () => {
    if (isOutOfStock) {
      toast.error('This product is out of stock')
      return
    }
    addItem(product, quantity)
    navigate('/cart')
  }

  return (
    <div className="bg-secondary-50 min-h-screen">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-secondary-500 hover:text-primary-600 transition-colors">Home</Link>
            <span className="text-secondary-300">/</span>
            <Link to="/shop" className="text-secondary-500 hover:text-primary-600 transition-colors">Shop</Link>
            <span className="text-secondary-300">/</span>
            <Link
              to={`/shop?category=${product.category.id}`}
              className="text-secondary-500 hover:text-primary-600 transition-colors"
            >
              {product.category.name}
            </Link>
            <span className="text-secondary-300">/</span>
            <span className="text-secondary-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Product main */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-secondary-100">
            <img
              src={product.images[activeImage]?.url || 'https://via.placeholder.com/600'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    'w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors',
                    activeImage === index ? 'border-primary-500' : 'border-transparent'
                  )}
                >
                  <img
                    src={image.url}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          <div className="mb-4">
            <Link
              to={`/shop?category=${product.category.id}`}
              className="text-sm text-primary-600 hover:text-primary-700"
            >
              {product.category.name}
            </Link>
          </div>

          <h1 className="text-3xl font-bold text-secondary-900">{product.name}</h1>

          <div className="mt-4 flex items-center gap-4">
            <span className="text-3xl font-bold text-secondary-900">
              {formatCurrency(product.price)}
            </span>
            {product.comparePrice && (
              <span className="text-xl text-secondary-400 line-through">
                {formatCurrency(product.comparePrice)}
              </span>
            )}
            {discount > 0 && (
              <Badge variant="danger" size="md">Save {discount}%</Badge>
            )}
          </div>

          <p className="mt-4 text-secondary-500">SKU: {product.sku}</p>

          {/* Stock status */}
          <div className="mt-4">
            {isOutOfStock ? (
              <Badge variant="danger" size="md" dot>Out of Stock</Badge>
            ) : isLowStock ? (
              <Badge variant="warning" size="md" dot>Only {product.stock} left in stock</Badge>
            ) : (
              <Badge variant="success" size="md" dot>In Stock</Badge>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 text-secondary-600 leading-relaxed">
            {product.description}
          </p>

          {/* Specifications */}
          {product.specifications && product.specifications.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-secondary-900 mb-3">Specifications</h3>
              <dl className="grid grid-cols-2 gap-3">
                {product.specifications.map((spec) => (
                  <div key={spec.key} className="flex justify-between text-sm">
                    <dt className="text-secondary-500">{spec.key}</dt>
                    <dd className="text-secondary-900 font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Quantity and actions */}
          {!isOutOfStock && (
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-secondary-700">Quantity</span>
                <div className="flex items-center border border-secondary-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-secondary-600 hover:bg-secondary-100 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <HiOutlineMinus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-3 text-secondary-600 hover:bg-secondary-100 transition-colors"
                    disabled={quantity >= product.stock}
                  >
                    <HiOutlinePlus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  icon={HiOutlineShoppingCart}
                  onClick={handleAddToCart}
                  className="flex-1"
                >
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={handleBuyNow}
                  className="flex-1"
                >
                  Buy Now
                </Button>
              </div>
            </div>
          )}

          {/* Additional actions */}
          <div className="mt-6 flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm text-secondary-600 hover:text-secondary-900">
              <HiOutlineHeart className="w-5 h-5" />
              Add to Wishlist
            </button>
            <button className="flex items-center gap-2 text-sm text-secondary-600 hover:text-secondary-900">
              <HiOutlineShare className="w-5 h-5" />
              Share
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-8 pt-8 border-t border-secondary-200">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2 text-sm text-secondary-600">
                <HiOutlineTruck className="w-5 h-5 text-primary-600" />
                <span>Free shipping over $100</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-secondary-600">
                <HiOutlineRefresh className="w-5 h-5 text-primary-600" />
                <span>30-day returns</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-secondary-600">
                <HiOutlineShieldCheck className="w-5 h-5 text-primary-600" />
                <span>Secure checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-secondary-900 mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
      </div>
    </div>
  )
}

export default ProductDetail
