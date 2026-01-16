import { useState, useMemo } from 'react'
import {
  HiOutlineSearch,
  HiOutlineExclamation,
  HiOutlineCheck,
  HiOutlinePencil
} from 'react-icons/hi'
import { Card, Table, Badge, Button, Input, Select, Modal, Pagination } from '../../components/common'
import { products as initialProducts } from '../../data/mockData'
import { formatCurrency, cn } from '../../utils/helpers'
import toast from 'react-hot-toast'

const Inventory = () => {
  const [products, setProducts] = useState(initialProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [stockFilter, setStockFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [editingStock, setEditingStock] = useState(null)
  const [newStock, setNewStock] = useState('')
  const itemsPerPage = 10

  // Calculate inventory stats
  const stats = useMemo(() => {
    const total = products.length
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
    const lowStock = products.filter(p => p.stock > 0 && p.stock <= p.lowStockThreshold).length
    const outOfStock = products.filter(p => p.stock === 0).length
    const totalValue = products.reduce((sum, p) => sum + (p.stock * p.price), 0)
    return { total, totalStock, lowStock, outOfStock, totalValue }
  }, [products])

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.sku.toLowerCase().includes(searchQuery.toLowerCase())

      let matchesStock = true
      if (stockFilter === 'low') {
        matchesStock = product.stock > 0 && product.stock <= product.lowStockThreshold
      } else if (stockFilter === 'out') {
        matchesStock = product.stock === 0
      } else if (stockFilter === 'in') {
        matchesStock = product.stock > product.lowStockThreshold
      }

      return matchesSearch && matchesStock
    })
  }, [products, searchQuery, stockFilter])

  // Paginate
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleUpdateStock = () => {
    if (!editingStock || newStock === '') return

    const stockValue = parseInt(newStock)
    if (isNaN(stockValue) || stockValue < 0) {
      toast.error('Please enter a valid stock quantity')
      return
    }

    setProducts(products.map(p =>
      p.id === editingStock.id
        ? { ...p, stock: stockValue, status: stockValue === 0 ? 'out_of_stock' : 'in_stock' }
        : p
    ))

    toast.success(`Stock updated for ${editingStock.name}`)
    setEditingStock(null)
    setNewStock('')
  }

  const getStockStatus = (product) => {
    if (product.stock === 0) return { label: 'Out of Stock', variant: 'danger' }
    if (product.stock <= product.lowStockThreshold) return { label: 'Low Stock', variant: 'warning' }
    return { label: 'In Stock', variant: 'success' }
  }

  const stockFilterOptions = [
    { value: '', label: 'All Stock Levels' },
    { value: 'in', label: 'In Stock' },
    { value: 'low', label: 'Low Stock' },
    { value: 'out', label: 'Out of Stock' }
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-secondary-900">Inventory Management</h1>
        <p className="text-secondary-500">Track and manage your product stock levels</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <p className="text-sm font-medium text-secondary-500">Total Products</p>
          <p className="mt-1 text-2xl font-bold text-secondary-900">{stats.total}</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-secondary-500">Total Units in Stock</p>
          <p className="mt-1 text-2xl font-bold text-secondary-900">{stats.totalStock.toLocaleString()}</p>
        </Card>
        <Card className={stats.lowStock > 0 ? 'border-warning-200 bg-warning-50' : ''}>
          <p className="text-sm font-medium text-secondary-500">Low Stock Items</p>
          <p className={cn('mt-1 text-2xl font-bold', stats.lowStock > 0 ? 'text-warning-700' : 'text-secondary-900')}>
            {stats.lowStock}
          </p>
        </Card>
        <Card className={stats.outOfStock > 0 ? 'border-danger-200 bg-danger-50' : ''}>
          <p className="text-sm font-medium text-secondary-500">Out of Stock</p>
          <p className={cn('mt-1 text-2xl font-bold', stats.outOfStock > 0 ? 'text-danger-700' : 'text-secondary-900')}>
            {stats.outOfStock}
          </p>
        </Card>
      </div>

      {/* Inventory value card */}
      <Card className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-primary-100">Total Inventory Value</p>
            <p className="mt-1 text-3xl font-bold">{formatCurrency(stats.totalValue)}</p>
          </div>
          <div className="text-primary-100 text-sm">
            Based on current stock × unit price
          </div>
        </div>
      </Card>

      {/* Filters */}
      <Card padding="default">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by product name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={HiOutlineSearch}
            />
          </div>
          <Select
            options={stockFilterOptions}
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            containerClassName="w-48"
          />
        </div>
      </Card>

      {/* Inventory table */}
      <Card padding="none">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Product</Table.Head>
              <Table.Head>SKU</Table.Head>
              <Table.Head align="center">Current Stock</Table.Head>
              <Table.Head align="center">Low Stock Alert</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head align="right">Stock Value</Table.Head>
              <Table.Head align="center">Action</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {paginatedProducts.length === 0 ? (
              <Table.Empty colSpan={7}>No products found</Table.Empty>
            ) : (
              paginatedProducts.map((product) => {
                const status = getStockStatus(product)
                return (
                  <Table.Row
                    key={product.id}
                    className={cn(
                      product.stock === 0 && 'bg-danger-50',
                      product.stock > 0 && product.stock <= product.lowStockThreshold && 'bg-warning-50'
                    )}
                  >
                    <Table.Cell>
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images[0]?.url}
                          alt={product.name}
                          className="w-10 h-10 rounded object-cover"
                        />
                        <div>
                          <p className="font-medium text-secondary-900">{product.name}</p>
                          <p className="text-xs text-secondary-500">{product.category.name}</p>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="font-mono text-sm">{product.sku}</span>
                    </Table.Cell>
                    <Table.Cell align="center">
                      <span className={cn(
                        'text-lg font-bold',
                        product.stock === 0 && 'text-danger-600',
                        product.stock > 0 && product.stock <= product.lowStockThreshold && 'text-warning-600',
                        product.stock > product.lowStockThreshold && 'text-success-600'
                      )}>
                        {product.stock}
                      </span>
                    </Table.Cell>
                    <Table.Cell align="center">
                      <span className="text-sm text-secondary-500">
                        {product.lowStockThreshold} units
                      </span>
                    </Table.Cell>
                    <Table.Cell>
                      <Badge
                        variant={status.variant}
                        size="sm"
                        dot
                      >
                        {status.label}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell align="right">
                      <span className="font-medium">
                        {formatCurrency(product.stock * product.price)}
                      </span>
                    </Table.Cell>
                    <Table.Cell align="center">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={HiOutlinePencil}
                        onClick={() => {
                          setEditingStock(product)
                          setNewStock(product.stock.toString())
                        }}
                      >
                        Update
                      </Button>
                    </Table.Cell>
                  </Table.Row>
                )
              })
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

      {/* Update Stock Modal */}
      <Modal
        isOpen={!!editingStock}
        onClose={() => {
          setEditingStock(null)
          setNewStock('')
        }}
        title="Update Stock"
        size="sm"
      >
        {editingStock && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-secondary-50 rounded-lg">
              <img
                src={editingStock.images[0]?.url}
                alt={editingStock.name}
                className="w-12 h-12 rounded object-cover"
              />
              <div>
                <p className="font-medium text-secondary-900">{editingStock.name}</p>
                <p className="text-sm text-secondary-500">SKU: {editingStock.sku}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm text-secondary-500 mb-1">Current Stock</p>
                <p className="text-2xl font-bold text-secondary-900">{editingStock.stock}</p>
              </div>
              <div className="text-2xl text-secondary-300">→</div>
              <div className="flex-1">
                <Input
                  label="New Stock"
                  type="number"
                  min="0"
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  autoFocus
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-secondary-200">
              <Button variant="secondary" onClick={() => {
                setEditingStock(null)
                setNewStock('')
              }}>
                Cancel
              </Button>
              <Button onClick={handleUpdateStock}>
                Update Stock
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Inventory
