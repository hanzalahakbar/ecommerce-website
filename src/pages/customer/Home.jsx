import { Link } from 'react-router-dom'
import {
  HiOutlineArrowRight,
  HiOutlineShoppingBag,
  HiOutlineTruck,
  HiOutlineShieldCheck,
  HiOutlineSupport,
  HiOutlineLightningBolt,
  HiOutlineStar
} from 'react-icons/hi'
import ProductCard from '../../components/features/ProductCard'
import { products, categories } from '../../data/mockData'

const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 8)
  const newArrivals = products.slice(0, 4)

  const features = [
    { icon: HiOutlineTruck, title: 'Free Shipping', description: 'On orders over $100' },
    { icon: HiOutlineShieldCheck, title: 'Secure Payment', description: '100% secure transactions' },
    { icon: HiOutlineSupport, title: '24/7 Support', description: 'Dedicated support team' },
    { icon: HiOutlineShoppingBag, title: 'Easy Returns', description: '30-day return policy' }
  ]

  const stats = [
    { value: '50K+', label: 'Happy Customers' },
    { value: '10K+', label: 'Products' },
    { value: '99%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Support' }
  ]

  return (
    <div className="bg-white">
      {/* Hero Section - Dark Professional Theme */}
      <section className="relative bg-secondary-950 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600 rounded-full filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl opacity-10 translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
                <HiOutlineLightningBolt className="w-4 h-4 text-primary-400" />
                <span className="text-sm font-medium text-primary-300">New Collection Available</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Elevate Your
                <span className="block mt-2 bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent">
                  Business Experience
                </span>
              </h1>

              <p className="mt-6 text-lg text-secondary-300 max-w-xl mx-auto lg:mx-0">
                Discover premium products powered by cutting-edge ERP technology.
                Quality, efficiency, and reliability - all in one place.
              </p>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:from-primary-500 hover:to-primary-400 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Shop Now
                  <HiOutlineArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/shop?featured=true"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300"
                >
                  View Featured
                  <HiOutlineStar className="w-5 h-5" />
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-secondary-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative hidden lg:block">
              <div className="relative">
                {/* Main Image Container */}
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"
                    alt="Premium Products"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-950/50 to-transparent" />
                </div>

                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 z-20 bg-white rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-success-100 flex items-center justify-center">
                      <HiOutlineShieldCheck className="w-6 h-6 text-success-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-secondary-900">Trusted Platform</div>
                      <div className="text-xs text-secondary-500">100% Secure Checkout</div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-4 -right-4 z-20 bg-accent-500 text-white rounded-full px-4 py-2 shadow-lg">
                  <span className="text-sm font-bold">20% OFF</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="py-8 bg-secondary-50 border-y border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4 p-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900">{feature.title}</h3>
                  <p className="text-sm text-secondary-500">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Browse</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-secondary-900">Shop by Category</h2>
            <p className="mt-4 text-lg text-secondary-500 max-w-2xl mx-auto">
              Explore our carefully curated categories to find exactly what you need
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.id}`}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-secondary-950/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-bold text-white">{category.name}</h3>
                  <p className="text-sm text-secondary-300 mt-1">{category.productCount} products</p>
                  <div className="mt-3 flex items-center gap-2 text-primary-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Shop Now</span>
                    <HiOutlineArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Curated Selection</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-secondary-900">Featured Products</h2>
              <p className="mt-2 text-secondary-500">Handpicked products just for you</p>
            </div>
            <Link
              to="/shop?featured=true"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              View All Products
              <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="absolute right-0 top-0 h-full" viewBox="0 0 400 600" fill="none">
            <circle cx="300" cy="300" r="250" fill="white" />
            <circle cx="400" cy="100" r="150" fill="white" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
                Limited Time Offer
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Get 20% Off Your First Order
              </h2>
              <p className="mt-4 text-lg text-primary-100 max-w-lg mx-auto lg:mx-0">
                Sign up today and receive an exclusive discount on your first purchase. Don't miss out on this amazing deal!
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold bg-white text-primary-700 rounded-xl shadow-lg hover:bg-secondary-50 transition-all duration-300"
                >
                  Create Account
                  <HiOutlineArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="text-9xl font-black text-white/20">20%</div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-black text-white">OFF</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Just In</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-secondary-900">New Arrivals</h2>
              <p className="mt-2 text-secondary-500">Check out our latest products</p>
            </div>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              View All New
              <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Stay Updated</h2>
            <p className="mt-4 text-lg text-secondary-400">
              Subscribe to our newsletter for exclusive deals, new arrivals, and insider updates.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-500 transition-colors shadow-lg shadow-primary-600/30"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-sm text-secondary-500">
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
