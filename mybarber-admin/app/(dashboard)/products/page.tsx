'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import { Product } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { Package, AlertTriangle, Plus, Edit2, Search, Image as ImageIcon, Eye, Save, Loader2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { TableSkeleton } from '@/components/ui/loading-skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { StatusBadge } from '@/components/ui/status-badge'
import { Modal } from '@/components/ui/modal'
import { Pagination } from '@/components/ui/pagination'

interface ProductFormData {
  name: string
  description: string
  category: string
  price: number
  sale_price: number | null
  stock: number
  image: string
  is_active: boolean
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    description: '',
    category: 'Pomade',
    price: 0,
    sale_price: null,
    stock: 0,
    image: '',
    is_active: true
  })
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const itemsPerPage = 10

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/admin/products')
      if (response.success) {
        setProducts(response.products)
      }
    } catch (error) {
      console.error('Failed to fetch products:', error)
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  const handleAddProduct = () => {
    setSelectedProduct(null)
    setFormData({
      name: '',
      description: '',
      category: 'Pomade',
      price: 0,
      sale_price: null,
      stock: 0,
      image: '',
      is_active: true
    })
    setIsModalOpen(true)
  }

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product)
    setFormData({
      name: product.name,
      description: product.description || '',
      category: product.category || 'Pomade',
      price: product.price,
      sale_price: product.sale_price || null,
      stock: product.stock,
      image: product.image || '',
      is_active: product.is_active
    })
    setIsModalOpen(true)
  }

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product)
    setIsViewModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setIsViewModalOpen(false)
    setSelectedProduct(null)
  }

  const handleSaveProduct = async () => {
    try {
      // Validation
      if (!formData.name || !formData.category || formData.price <= 0) {
        toast.error('Name, category, and valid price are required')
        return
      }

      setSaving(true)

      if (selectedProduct) {
        // Update existing product
        const response = await apiClient.put(`/admin/products/${selectedProduct.id}`, formData)
        if (response.success) {
          toast.success('Product updated successfully')
          fetchProducts()
          handleCloseModal()
        }
      } else {
        // Create new product
        const response = await apiClient.post('/admin/products', formData)
        if (response.success) {
          toast.success('Product created successfully')
          fetchProducts()
          handleCloseModal()
        }
      }
    } catch (error: any) {
      console.error('Failed to save product:', error)
      toast.error(error?.response?.data?.message || 'Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteProduct = async (productId: string | number) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return
    }

    try {
      setDeleting(true)
      const response = await apiClient.delete(`/admin/products/${productId}`)
      if (response.success) {
        toast.success('Product deleted successfully')
        fetchProducts()
        handleCloseModal()
      }
    } catch (error: any) {
      console.error('Failed to delete product:', error)
      toast.error(error?.response?.data?.message || 'Failed to delete product')
    } finally {
      setDeleting(false)
    }
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.category || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 w-64 bg-muted rounded animate-pulse"></div>
            <div className="h-5 w-48 bg-muted rounded animate-pulse mt-2"></div>
          </div>
          <div className="h-10 w-32 bg-muted rounded animate-pulse"></div>
        </div>
        <TableSkeleton />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Product Management</h1>
          <p className="text-muted">Manage your product inventory</p>
        </div>
        <button 
          onClick={handleAddProduct}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-colors"
        >
          <Plus className="h-5 w-5" />
          Add Product
        </button>
      </div>

      {/* Search Bar */}
      <div className="rounded-lg border bg-card p-4 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search products by name or category..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Products Table */}
      {paginatedProducts.length > 0 ? (
        <>
          <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/20 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Image</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Product</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Stock</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {paginatedProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-secondary/5 transition-colors">
                      <td className="px-6 py-4">
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="h-12 w-12 rounded-lg object-cover border border-border"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/30 border border-border">
                            <ImageIcon className="h-6 w-6 text-muted" />
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-foreground">{product.name}</div>
                          {product.description && (
                            <div className="text-xs text-muted truncate max-w-xs mt-1">
                              {product.description.substring(0, 60)}...
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        <span className="inline-flex items-center rounded-full bg-secondary/30 px-2.5 py-0.5 text-xs font-medium">
                          {product.category || 'Uncategorized'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-foreground">
                          {formatCurrency(product.price)}
                        </div>
                        {product.sale_price && product.is_sale && (
                          <div className="text-xs text-muted line-through">
                            {formatCurrency(product.sale_price)}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${
                            product.stock < 10 ? 'text-warning' : 'text-foreground'
                          }`}>
                            {product.stock}
                          </span>
                          {product.stock < 10 && (
                            <div className="flex items-center gap-1 text-xs text-warning bg-warning/10 px-2 py-0.5 rounded-full">
                              <AlertTriangle className="h-3 w-3" />
                              Low
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={product.is_active ? 'active' : 'inactive'} type="product" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                          >
                            <Edit2 className="h-4 w-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleViewProduct(product)}
                            className="inline-flex items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={filteredProducts.length}
              itemsPerPage={itemsPerPage}
            />
          )}
        </>
      ) : (
        <EmptyState
          icon={Package}
          title={searchTerm ? 'No products found' : 'No products yet'}
          description={searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first product'}
          action={!searchTerm ? { label: 'Add Product', onClick: handleAddProduct } : undefined}
        />
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedProduct ? 'Edit Product' : 'Add New Product'}
        size="lg"
      >
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter product name"
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter product description"
              rows={3}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              required
            >
              <option value="Pomade">Pomade</option>
              <option value="Wax">Wax</option>
              <option value="Clay">Clay</option>
              <option value="Gel">Gel</option>
              <option value="Shampoo">Shampoo</option>
              <option value="Conditioner">Conditioner</option>
              <option value="Oil">Oil</option>
              <option value="Tools">Tools</option>
              <option value="Accessories">Accessories</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Price & Sale Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Price (Rp) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="1000"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                placeholder="0"
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Original Price (Rp)
              </label>
              <input
                type="number"
                min="0"
                step="1000"
                value={formData.sale_price || ''}
                onChange={(e) => setFormData({ ...formData, sale_price: e.target.value ? parseFloat(e.target.value) : null })}
                placeholder="For sale items"
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Stock Quantity
            </label>
            <input
              type="number"
              min="0"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
              placeholder="Enter stock quantity"
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Image URL
            </label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {formData.image && (
              <div className="mt-2">
                <img 
                  src={formData.image} 
                  alt="Preview" 
                  className="h-20 w-20 rounded-lg object-cover border-2 border-primary"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </div>
            )}
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Status
            </label>
            <select
              value={formData.is_active ? 'active' : 'inactive'}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.value === 'active' })}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            {selectedProduct && (
              <button
                onClick={() => handleDeleteProduct(selectedProduct.id)}
                disabled={deleting || saving}
                className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deleting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </>
                )}
              </button>
            )}
            <div className="flex-1"></div>
            <button
              onClick={handleCloseModal}
              disabled={saving || deleting}
              className="rounded-lg bg-secondary px-4 py-2 text-foreground hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveProduct}
              disabled={saving || deleting}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  {selectedProduct ? 'Update' : 'Create'}
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={handleCloseModal}
        title="Product Details"
        size="lg"
      >
        {selectedProduct && (
          <div className="space-y-6">
            {/* Header with Image */}
            <div className="flex items-start gap-6 pb-6 border-b">
              <div className="flex-shrink-0">
                {selectedProduct.image ? (
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="h-32 w-32 rounded-lg object-cover border-4 border-primary"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center rounded-lg bg-primary/10 border-4 border-primary/20">
                    <Package className="h-16 w-16 text-primary" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground">{selectedProduct.name}</h3>
                <p className="text-muted mt-1">
                  <span className="inline-flex items-center rounded-full bg-secondary/30 px-3 py-1 text-sm font-medium">
                    {selectedProduct.category}
                  </span>
                </p>
                <div className="mt-3">
                  <StatusBadge status={selectedProduct.is_active ? 'active' : 'inactive'} type="product" />
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <p className="text-2xl font-bold text-foreground">{formatCurrency(selectedProduct.price)}</p>
                <p className="text-xs text-muted mt-1">Price</p>
              </div>
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <p className="text-2xl font-bold text-foreground">{selectedProduct.stock}</p>
                <p className="text-xs text-muted mt-1">Stock</p>
              </div>
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <p className="text-2xl font-bold text-foreground">{selectedProduct.rating || 0}</p>
                <p className="text-xs text-muted mt-1">Rating</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4">
              {selectedProduct.description && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Description</h4>
                  <p className="text-sm text-muted leading-relaxed">{selectedProduct.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Product ID</h4>
                  <p className="text-sm text-muted">{selectedProduct.id}</p>
                </div>
                {selectedProduct.sale_price && selectedProduct.is_sale && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">Original Price</h4>
                    <p className="text-sm text-muted line-through">{formatCurrency(selectedProduct.sale_price)}</p>
                  </div>
                )}
              </div>

              {selectedProduct.created_at && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Added On</h4>
                  <p className="text-sm text-muted">{new Date(selectedProduct.created_at).toLocaleDateString()}</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t">
              <button
                onClick={() => {
                  handleCloseModal()
                  handleEditProduct(selectedProduct)
                }}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-colors"
              >
                <Edit2 className="h-4 w-4" />
                Edit Product
              </button>
              <button
                onClick={handleCloseModal}
                className="rounded-lg bg-secondary px-4 py-2 text-foreground hover:bg-secondary/80 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
