import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineViewGrid,
  HiOutlineViewList,
  HiOutlineX
} from 'react-icons/hi'
import { Input, Select, Pagination, Button } from '../../components/common'
import ProductCard from '../../components/features/ProductCard'
import { products, categories } from '../../data/mockData'
import { cn } from '../../utils/helpers'

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)

  // Get filters from URL params
  const searchQuery = searchParams.get('search') || ''
  const categoryFilter = searchParams.get('category') || ''
  const sortBy = searchParams.get('sort') || 'newest'
  const priceRange = searchParams.get('price') || ''
  const currentPage = parseInt(searchParams.get('page') || '1')
  const itemsPerPage = 12

  // Update URL params
  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams)
    if (value) {
      newParams.set(key, value)
    } else {
      newParams.delete(key)
    }
    newParams.set('page', '1') // Reset to page 1 on filter change
    setSearchParams(newParams)
  }

  const setPage = (page) => {
    const newParams = new URLSearchParams(searchParams)
    newParams.set('page', page.toString())
    setSearchParams(newParams)
  }

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter(product => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = product.name.toLowerCase().includes(query) ||
                             product.description.toLowerCase().includes(query) ||
                             product.tags.some(tag => tag.toLowerCase().includes(query))
        if (!matchesSearch) return false
      }

      // Category filter
      if (categoryFilter && product.category.id !== categoryFilter) {
        return false
      }

      // Price range filter
      if (priceRange) {
        const [min, max] = priceRange.split('-').map(Number)
        if (product.price < min || (max && product.price > max)) {
          return false
        }
      }

      return true
    })

    // Sort
    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name_asc':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name_desc':
        result.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }

    return result
  }, [searchQuery, categoryFilter, sortBy, priceRange])

  // Paginate
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'name_asc', label: 'Name: A to Z' },
    { value: 'name_desc', label: 'Name: Z to A' }
  ]

  const priceOptions = [
    { value: '', label: 'All Prices' },
    { value: '0-50', label: 'Under $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100-200', label: '$100 - $200' },
    { value: '200-500', label: '$200 - $500' },
    { value: '500-10000', label: '$500+' }
  ]

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    ...categories.map(c => ({ value: c.id, label: c.name }))
  ]

  const activeFiltersCount = [searchQuery, categoryFilter, priceRange].filter(Boolean).length

  const clearAllFilters = () => {
    setSearchParams({})
  }

  return (
    <div className="bg-secondary-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-secondary-900 via-secondary-800 to-secondary-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Shop All Products</h1>
          <p className="mt-2 text-secondary-300">
            Showing {filteredProducts.length} products
            {searchQuery && <span className="text-primary-400"> for "{searchQuery}"</span>}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar filters - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            {/* Search */}
            <div>
              <h3 className="text-sm font-medium text-secondary-900 mb-3">Search</h3>
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => updateParam('search', e.target.value)}
                icon={HiOutlineSearch}
              />
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-sm font-medium text-secondary-900 mb-3">Categories</h3>
              <div className="space-y-2">
                {categoryOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateParam('category', option.value)}
                    className={cn(
                      'block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                      categoryFilter === option.value
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-secondary-600 hover:bg-secondary-50'
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div>
              <h3 className="text-sm font-medium text-secondary-900 mb-3">Price Range</h3>
              <div className="space-y-2">
                {priceOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateParam('price', option.value)}
                    className={cn(
                      'block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                      priceRange === option.value
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-secondary-600 hover:bg-secondary-50'
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="w-full"
              >
                Clear all filters
              </Button>
            )}
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-secondary-200">
            <div className="flex items-center gap-4">
              {/* Mobile filter button */}
              <Button
                variant="secondary"
                size="sm"
                icon={HiOutlineFilter}
                onClick={() => setShowFilters(true)}
                className="lg:hidden"
              >
                Filters
                {activeFiltersCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary-600 text-white rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>

              {/* View toggle */}
              <div className="hidden sm:flex items-center border border-secondary-300 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-2 transition-colors',
                    viewMode === 'grid' ? 'bg-secondary-100 text-secondary-900' : 'text-secondary-400'
                  )}
                >
                  <HiOutlineViewGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-2 transition-colors',
                    viewMode === 'list' ? 'bg-secondary-100 text-secondary-900' : 'text-secondary-400'
                  )}
                >
                  <HiOutlineViewList className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-secondary-500 hidden sm:block">Sort by:</span>
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                containerClassName="w-44"
              />
            </div>
          </div>

          {/* Active filters */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-sm text-secondary-500">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm">
                  Search: {searchQuery}
                  <button onClick={() => updateParam('search', '')}>
                    <HiOutlineX className="w-4 h-4" />
                  </button>
                </span>
              )}
              {categoryFilter && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm">
                  {categories.find(c => c.id === categoryFilter)?.name}
                  <button onClick={() => updateParam('category', '')}>
                    <HiOutlineX className="w-4 h-4" />
                  </button>
                </span>
              )}
              {priceRange && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm">
                  ${priceRange.replace('-', ' - $')}
                  <button onClick={() => updateParam('price', '')}>
                    <HiOutlineX className="w-4 h-4" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Products grid */}
          {paginatedProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-secondary-500">No products found matching your criteria.</p>
              <Button variant="secondary" className="mt-4" onClick={clearAllFilters}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className={cn(
                'grid gap-6',
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              )}>
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile filters modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl overflow-y-auto">
            <div className="p-4 border-b border-secondary-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={() => setShowFilters(false)}>
                <HiOutlineX className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 space-y-6">
              {/* Search */}
              <div>
                <h3 className="text-sm font-medium text-secondary-900 mb-3">Search</h3>
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => updateParam('search', e.target.value)}
                  icon={HiOutlineSearch}
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-sm font-medium text-secondary-900 mb-3">Categories</h3>
                <Select
                  options={categoryOptions}
                  value={categoryFilter}
                  onChange={(e) => updateParam('category', e.target.value)}
                />
              </div>

              {/* Price range */}
              <div>
                <h3 className="text-sm font-medium text-secondary-900 mb-3">Price Range</h3>
                <Select
                  options={priceOptions}
                  value={priceRange}
                  onChange={(e) => updateParam('price', e.target.value)}
                />
              </div>

              <div className="pt-4 space-y-3">
                <Button fullWidth onClick={() => setShowFilters(false)}>
                  Apply Filters
                </Button>
                {activeFiltersCount > 0 && (
                  <Button variant="ghost" fullWidth onClick={clearAllFilters}>
                    Clear all filters
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  )
}

export default Shop
