'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import { Service } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { Wrench, Clock, Plus, Edit2, DollarSign } from 'lucide-react'
import { toast } from 'sonner'
import { CardSkeleton } from '@/components/ui/loading-skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { StatusBadge } from '@/components/ui/status-badge'
import { Modal } from '@/components/ui/modal'

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all')

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/services')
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
    setIsModalOpen(true)
  }

  const handleEditService = (service: Service) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedService(null)
  }

  const toggleServiceStatus = async (serviceId: string | number, currentStatus: boolean) => {
    try {
      // This endpoint needs to be implemented in backend
      toast.info('Service status toggle coming soon')
    } catch (error) {
      console.error('Failed to toggle service status:', error)
      toast.error('Failed to update service status')
    }
  }

  const filteredServices = services.filter(service => {
    if (filter === 'all') return true
    if (filter === 'active') return service.is_active
    if (filter === 'inactive') return !service.is_active
    return true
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

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {[
          { label: 'All Services', value: 'all', count: stats.all },
          { label: 'Active', value: 'active', count: stats.active },
          { label: 'Inactive', value: 'inactive', count: stats.inactive },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value as any)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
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

      {/* Services Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <div key={service.id} className="group rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
                    <Wrench className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{service.name}</h3>
                    {service.category && (
                      <p className="text-sm text-muted">{service.category}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => toggleServiceStatus(service.id, service.is_active)}
                  className="transition-transform hover:scale-110"
                >
                  <StatusBadge status={service.is_active ? 'active' : 'inactive'} type="service" />
                </button>
              </div>

              {service.description && (
                <p className="mt-4 text-sm text-muted line-clamp-2">
                  {service.description}
                </p>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <div className="flex items-center gap-2">
                  <div className="text-2xl font-bold text-primary">
                    {formatCurrency(service.price)}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted bg-secondary/30 px-2.5 py-1 rounded-full">
                  <Clock className="h-4 w-4" />
                  {service.duration_minutes || service.durationMinutes || 0} min
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEditService(service)}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                >
                  <Edit2 className="h-4 w-4" />
                  Edit Service
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Wrench}
          title={filter !== 'all' ? 'No services in this category' : 'No services yet'}
          description={filter !== 'all' ? 'Try selecting a different filter' : 'Get started by adding your first service'}
          action={filter === 'all' ? { label: 'Add Service', onClick: handleAddService } : undefined}
        />
      )}

      {/* Add/Edit Modal - Placeholder */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedService ? 'Edit Service' : 'Add New Service'}
        size="lg"
      >
        <div className="text-center py-8 text-muted">
          <p>Service form coming soon...</p>
          <p className="text-sm mt-2">This will include name, description, pricing, and duration settings.</p>
        </div>
      </Modal>
    </div>
  )
}
