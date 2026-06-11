'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import { Service } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { Wrench, Clock, Plus, Edit2, Eye, Save, Loader2, Trash2, Search } from 'lucide-react'
import { toast } from 'sonner'
import { CardSkeleton } from '@/components/ui/loading-skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { StatusBadge } from '@/components/ui/status-badge'
import { Modal } from '@/components/ui/modal'

interface ServiceFormData {
  name: string
  description: string
  category: string
  price: number
  duration_minutes: number
  is_active: boolean
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [formData, setFormData] = useState<ServiceFormData>({
    name: '',
    description: '',
    category: 'Haircut',
    price: 0,
    duration_minutes: 30,
    is_active: true
  })
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/admin/services')
      if (response.success) {
        setServices(response.services)
      }
    } catch (error) {
      console.error('Failed to fetch services:', error)
      toast.error('Failed to load services')
    } finally {
      setLoading(false)
    }
  }

  const handleAddService = () => {
    setSelectedService(null)
    setFormData({
      name: '',
      description: '',
      category: 'Haircut',
      price: 0,
      duration_minutes: 30,
      is_active: true
    })
    setIsModalOpen(true)
  }

  const handleEditService = (service: Service) => {
    setSelectedService(service)
    setFormData({
      name: service.name,
      description: service.description || '',
      category: service.category || 'Haircut',
      price: service.price,
      duration_minutes: service.duration_minutes || service.durationMinutes || 30,
      is_active: service.is_active
    })
    setIsModalOpen(true)
  }

  const handleViewService = (service: Service) => {
    setSelectedService(service)
    setIsViewModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setIsViewModalOpen(false)
    setSelectedService(null)
  }

  const handleSaveService = async () => {
    try {
      if (!formData.name || !formData.category || formData.price <= 0) {
        toast.error('Name, category, and valid price are required')
        return
      }

      setSaving(true)

      if (selectedService) {
        const response = await apiClient.put(`/admin/services/${selectedService.id}`, formData)
        if (response.success) {
          toast.success('Service updated successfully')
          fetchServices()
          handleCloseModal()
        }
      } else {
        const response = await apiClient.post('/admin/services', formData)
        if (response.success) {
          toast.success('Service created successfully')
          fetchServices()
          handleCloseModal()
        }
      }
    } catch (error: any) {
      console.error('Failed to save service:', error)
      toast.error(error?.response?.data?.message || 'Failed to save service')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteService = async (serviceId: string | number) => {
    if (!confirm('Are you sure you want to delete this service?')) {
      return
    }

    try {
      setDeleting(true)
      const response = await apiClient.delete(`/admin/services/${serviceId}`)
      if (response.success) {
        toast.success('Service deleted successfully')
        fetchServices()
        handleCloseModal()
      }
    } catch (error: any) {
      console.error('Failed to delete service:', error)
      toast.error(error?.response?.data?.message || 'Failed to delete service')
    } finally {
      setDeleting(false)
    }
  }

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (service.category || '').toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || 
      (filter === 'active' && service.is_active) ||
      (filter === 'inactive' && !service.is_active)
    return matchesSearch && matchesFilter
  })

  const stats = {
    all: services.length,
    active: services.filter(s => s.is_active).length,
    inactive: services.filter(s => !s.is_active).length,
  }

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
        <CardSkeleton count={6} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Service Management</h1>
          <p className="text-muted">Manage your services and pricing</p>
        </div>
        <button 
          onClick={handleAddService}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-colors"
        >
          <Plus className="h-5 w-5" />
          Add Service
        </button>
      </div>

      {/* Search & Filter */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border bg-card p-4 shadow-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search services by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          {[
            { label: 'All Services', value: 'all', count: stats.all },
            { label: 'Active', value: 'active', count: stats.active },
            { label: 'Inactive', value: 'inactive', count: stats.inactive },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value as any)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors flex-1 ${
                filter === tab.value
                  ? 'bg-primary text-white'
                  : 'bg-card text-foreground hover:bg-secondary/30 border border-border'
              }`}
            >
              {tab.label}
              <span className={`rounded-full px-2 py-0.5 text-xs ${
                filter === tab.value
                  ? 'bg-primary-dark text-white'
                  : 'bg-secondary text-foreground'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <div key={service.id} className="group rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 flex-shrink-0">
                    <Wrench className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-foreground truncate">{service.name}</h3>
                    {service.category && (
                      <p className="text-sm text-muted truncate">{service.category}</p>
                    )}
                  </div>
                </div>
                <StatusBadge status={service.is_active ? 'active' : 'inactive'} type="service" />
              </div>

              {service.description && (
                <p className="text-sm text-muted line-clamp-2 mb-4">
                  {service.description}
                </p>
              )}

              <div className="flex items-center justify-between border-t border-border pt-4">
                <div className="text-2xl font-bold text-primary">
                  {formatCurrency(service.price)}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted bg-secondary/30 px-2.5 py-1 rounded-full">
                  <Clock className="h-4 w-4" />
                  {service.duration_minutes || service.durationMinutes || 0} min
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEditService(service)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                >
                  <Edit2 className="h-4 w-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleViewService(service)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Wrench}
          title={searchTerm || filter !== 'all' ? 'No services found' : 'No services yet'}
          description={searchTerm || filter !== 'all' ? 'Try adjusting your search or filters' : 'Get started by adding your first service'}
          action={!searchTerm && filter === 'all' ? { label: 'Add Service', onClick: handleAddService } : undefined}
        />
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedService ? 'Edit Service' : 'Add New Service'}
        size="lg"
      >
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Service Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Classic Haircut"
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
              placeholder="Enter service description"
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
              <option value="Haircut">Haircut</option>
              <option value="Beard">Beard</option>
              <option value="Coloring">Coloring</option>
              <option value="Treatment">Treatment</option>
              <option value="Styling">Styling</option>
              <option value="Package">Package</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Price & Duration */}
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
                Duration (minutes)
              </label>
              <input
                type="number"
                min="5"
                max="300"
                step="5"
                value={formData.duration_minutes}
                onChange={(e) => setFormData({ ...formData, duration_minutes: parseInt(e.target.value) || 30 })}
                placeholder="30"
                className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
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
            {selectedService && (
              <button
                onClick={() => handleDeleteService(selectedService.id)}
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
              onClick={handleSaveService}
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
                  {selectedService ? 'Update' : 'Create'}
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
        title="Service Details"
        size="lg"
      >
        {selectedService && (
          <div className="space-y-6">
            {/* Header with Icon */}
            <div className="flex items-start gap-6 pb-6 border-b">
              <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-primary/10 border-4 border-primary/20 flex-shrink-0">
                <Wrench className="h-10 w-10 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground">{selectedService.name}</h3>
                <p className="text-muted mt-1">
                  <span className="inline-flex items-center rounded-full bg-secondary/30 px-3 py-1 text-sm font-medium">
                    {selectedService.category}
                  </span>
                </p>
                <div className="mt-3">
                  <StatusBadge status={selectedService.is_active ? 'active' : 'inactive'} type="service" />
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <p className="text-2xl font-bold text-primary">{formatCurrency(selectedService.price)}</p>
                <p className="text-xs text-muted mt-1">Price</p>
              </div>
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Clock className="h-5 w-5 text-primary" />
                  <p className="text-2xl font-bold text-foreground">
                    {selectedService.duration_minutes || selectedService.durationMinutes || 0}
                  </p>
                </div>
                <p className="text-xs text-muted mt-1">Minutes</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4">
              {selectedService.description && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Description</h4>
                  <p className="text-sm text-muted leading-relaxed">{selectedService.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Service ID</h4>
                  <p className="text-sm text-muted">{selectedService.id}</p>
                </div>
                {selectedService.created_at && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">Created</h4>
                    <p className="text-sm text-muted">
                      {new Date(selectedService.created_at).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t">
              <button
                onClick={() => {
                  handleCloseModal()
                  handleEditService(selectedService)
                }}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-colors"
              >
                <Edit2 className="h-4 w-4" />
                Edit Service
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
