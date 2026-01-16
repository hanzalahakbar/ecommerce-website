import { useState, useMemo } from 'react'
import {
  HiOutlinePlus,
  HiOutlinePencil,
  HiOutlineTrash,
  HiOutlineSearch,
  HiOutlineFilter
} from 'react-icons/hi'
import { Card, Table, Badge, Button, Input, Select, Modal, Pagination } from '../../components/common'
import { products as initialProducts, categories } from '../../data/mockData'
import { formatCurrency, formatStatus, getStatusColor, cn } from '../../utils/helpers'
import toast from 'react-hot-toast'

const Products = () => {
  const [products, setProducts] = useState(initialProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const itemsPerPage = 8

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.sku.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = !categoryFilter || product.category.id === categoryFilter
      const matchesStatus = !statusFilter || product.status === statusFilter
      return matchesSearch && matchesCategory && matchesStatus
    })
  }, [products, searchQuery, categoryFilter, statusFilter])

  // Paginate
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    description: '',
    price: '',
    comparePrice: '',
    category: '',
    stock: '',
    lowStockThreshold: '10',
    status: 'in_stock',
    featured: false
  })

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product)
      setFormData({
        name: product.name,
        sku: product.sku,
        description: product.description,
        price: product.price.toString(),
        comparePrice: product.comparePrice?.toString() || '',
        category: product.category.id,
        stock: product.stock.toString(),
        lowStockThreshold: product.lowStockThreshold.toString(),
        status: product.status,
        featured: product.featured
      })
    } else {
      setEditingProduct(null)
      setFormData({
        name: '',
        sku: '',
        description: '',
        price: '',
        comparePrice: '',
        category: '',
        stock: '',
        lowStockThreshold: '10',
        status: 'in_stock',
        featured: false
      })
    }
    setIsModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const categoryObj = categories.find(c => c.id === formData.category)

    const productData = {
      name: formData.name,
      sku: formData.sku.toUpperCase(),
      description: formData.description,
      price: parseFloat(formData.price),
      comparePrice: formData.comparePrice ? parseFloat(formData.comparePrice) : null,
      category: categoryObj,
      stock: parseInt(formData.stock),
      lowStockThreshold: parseInt(formData.lowStockThreshold),
      status: parseInt(formData.stock) === 0 ? 'out_of_stock' : formData.status,
      featured: formData.featured,
      images: editingProduct?.images || [{ url: 'https://via.placeholder.com/400', alt: formData.name }]
    }

    if (editingProduct) {
      setProducts(products.map(p =>
        p.id === editingProduct.id ? { ...p, ...productData } : p
      ))
      toast.success('Product updated successfully')
    } else {
      const newProduct = {
        ...productData,
        id: String(products.length + 1),
        createdAt: new Date().toISOString()
      }
      setProducts([newProduct, ...products])
      toast.success('Product created successfully')
    }

    setIsModalOpen(false)
  }

  const handleDelete = (product) => {
    setProducts(products.filter(p => p.id !== product.id))
    setDeleteConfirm(null)
    toast.success('Product deleted successfully')
  }

  const categoryOptions = categories.map(c => ({ value: c.id, label: c.name }))
  const statusOptions = [
    { value: 'in_stock', label: 'In Stock' },
    { value: 'out_of_stock', label: 'Out of Stock' },
    { value: 'discontinued', label: 'Discontinued' }
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Products</h1>
          <p className="text-secondary-500">Manage your product catalog</p>
        </div>
        <Button icon={HiOutlinePlus} onClick={() => handleOpenModal()}>
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <Card padding="default">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={HiOutlineSearch}
            />
          </div>
          <div className="flex gap-4">
            <Select
              options={[{ value: '', label: 'All Categories' }, ...categoryOptions]}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              placeholder="Category"
              containerClassName="w-40"
            />
            <Select
              options={[{ value: '', label: 'All Status' }, ...statusOptions]}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              placeholder="Status"
              containerClassName="w-40"
            />
          </div>
        </div>
      </Card>

      {/* Products table */}
      <Card padding="none">
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Head>Product</Table.Head>
              <Table.Head>SKU</Table.Head>
              <Table.Head>Category</Table.Head>
              <Table.Head align="right">Price</Table.Head>
              <Table.Head align="center">Stock</Table.Head>
              <Table.Head>Status</Table.Head>
              <Table.Head align="center">Actions</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {paginatedProducts.length === 0 ? (
              <Table.Empty colSpan={7}>No products found</Table.Empty>
            ) : (
              paginatedProducts.map((product) => (
                <Table.Row key={product.id}>
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]?.url}
                        alt={product.name}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div>
                        <p className="font-medium text-secondary-900">{product.name}</p>
                        {product.featured && (
                          <Badge variant="primary" size="sm">Featured</Badge>
                        )}
                      </div>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="font-mono text-sm">{product.sku}</span>
                  </Table.Cell>
                  <Table.Cell>{product.category.name}</Table.Cell>
                  <Table.Cell align="right">
                    <div>
                      <p className="font-medium">{formatCurrency(product.price)}</p>
                      {product.comparePrice && (
                        <p className="text-xs text-secondary-400 line-through">
                          {formatCurrency(product.comparePrice)}
                        </p>
                      )}
                    </div>
                  </Table.Cell>
                  <Table.Cell align="center">
                    <span className={cn(
                      'font-medium',
                      product.stock === 0 && 'text-danger-600',
                      product.stock > 0 && product.stock <= product.lowStockThreshold && 'text-warning-600'
                    )}>
                      {product.stock}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge className={getStatusColor(product.status)} size="sm">
                      {formatStatus(product.status)}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell align="center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleOpenModal(product)}
                        className="p-1 text-secondary-600 hover:text-primary-600 transition-colors"
                      >
                        <HiOutlinePencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(product)}
                        className="p-1 text-secondary-600 hover:text-danger-600 transition-colors"
                      >
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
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

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Product Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter product name"
            />
            <Input
              label="SKU"
              required
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              placeholder="e.g., PRD-001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-1">
              Description <span className="text-danger-500">*</span>
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-secondary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={3}
              placeholder="Enter product description"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Price"
              required
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="0.00"
            />
            <Input
              label="Compare Price"
              type="number"
              step="0.01"
              min="0"
              value={formData.comparePrice}
              onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
              placeholder="0.00"
              helperText="Original price (optional)"
            />
            <Select
              label="Category"
              required
              options={categoryOptions}
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Stock Quantity"
              required
              type="number"
              min="0"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              placeholder="0"
            />
            <Input
              label="Low Stock Threshold"
              type="number"
              min="0"
              value={formData.lowStockThreshold}
              onChange={(e) => setFormData({ ...formData, lowStockThreshold: e.target.value })}
              placeholder="10"
            />
            <Select
              label="Status"
              options={statusOptions}
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="featured" className="text-sm text-secondary-700">
              Featured product (shown on homepage)
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-secondary-200">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingProduct ? 'Update Product' : 'Create Product'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Product"
        size="sm"
      >
        <p className="text-secondary-600">
          Are you sure you want to delete <strong>{deleteConfirm?.name}</strong>? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3 mt-6">
          <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => handleDelete(deleteConfirm)}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default Products
