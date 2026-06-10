'use client'

import { useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import { Barber } from '@/types'
import { Scissors, Star, Plus, Edit2, Eye, Briefcase, X, Save, Loader2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { CardSkeleton } from '@/components/ui/loading-skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { StatusBadge } from '@/components/ui/status-badge'
import { Modal } from '@/components/ui/modal'

interface BarberFormData {
  name: string
  specialty: string
  experience_years: number
  location: string
  image: string
  status: 'active' | 'inactive'
}

export default function BarbersPage() {
  const [barbers, setBarbers] = useState<Barber[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState<BarberFormData>({
    name: '',
    specialty: '',
    experience_years: 0,
    location: 'Jakarta',
    image: '',
    status: 'active'
  })
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchBarbers()
  }, [])

  const fetchBarbers = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/admin/barbers')
      if (response.success) {
        setBarbers(response.barbers)
      }
    } catch (error) {
      console.error('Failed to fetch barbers:', error)
      toast.error('Failed to load barbers')
    } finally {
      setLoading(false)
    }
  }

  const handleAddBarber = () => {
    setSelectedBarber(null)
    setFormData({
      name: '',
      specialty: '',
      experience_years: 0,
      location: 'Jakarta',
      image: '',
      status: 'active'
    })
    setIsModalOpen(true)
  }

  const handleEditBarber = (barber: Barber) => {
    setSelectedBarber(barber)
    setFormData({
      name: barber.name,
      specialty: barber.specialty || barber.specialization || '',
      experience_years: barber.experience_years || 0,
      location: barber.location || 'Jakarta',
      image: barber.image || barber.photo || '',
      status: barber.status || 'active'
    })
    setIsModalOpen(true)
  }

  const handleViewBarber = (barber: Barber) => {
    setSelectedBarber(barber)
    setIsViewModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setIsViewModalOpen(false)
    setSelectedBarber(null)
  }

  const handleSaveBarber = async () => {
    try {
      // Validation
      if (!formData.name || !formData.specialty) {
        toast.error('Name and specialty are required')
        return
      }

      setSaving(true)

      if (selectedBarber) {
        // Update existing barber
        const response = await apiClient.put(`/admin/barbers/${selectedBarber.id}`, formData)
        if (response.success) {
          toast.success('Barber updated successfully')
          fetchBarbers()
          handleCloseModal()
        }
      } else {
        // Create new barber
        const response = await apiClient.post('/admin/barbers', formData)
        if (response.success) {
          toast.success('Barber created successfully')
          fetchBarbers()
          handleCloseModal()
        }
      }
    } catch (error: any) {
      console.error('Failed to save barber:', error)
      toast.error(error?.response?.data?.message || 'Failed to save barber')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteBarber = async (barberId: string | number) => {
    if (!confirm('Are you sure you want to delete this barber?')) {
      return
    }

    try {
      setDeleting(true)
      const response = await apiClient.delete(`/admin/barbers/${barberId}`)
      if (response.success) {
        toast.success('Barber deleted successfully')
        fetchBarbers()
        handleCloseModal()
      }
    } catch (error: any) {
      console.error('Failed to delete barber:', error)
      toast.error(error?.response?.data?.message || 'Failed to delete barber')
    } finally {
      setDeleting(false)
    }
  }

  const filteredBarbers = barbers.filter(barber =>
    barber.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (barber.specialty || barber.specialization || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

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
          <h1 className="text-3xl font-heading font-bold text-foreground">Barber Management</h1>
          <p className="text-muted">Manage your professional barbers</p>
        </div>
        <button 
          onClick={handleAddBarber}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-colors"
        >
          <Plus className="h-5 w-5" />
          Add Barber
        </button>
      </div>

      {/* Search Bar */}
      <div className="rounded-lg border bg-card p-4 shadow-sm">
        <div className="relative">
          <Scissors className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search barbers by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-border bg-background py-2 pl-10 pr-4 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Barbers Grid */}
      {filteredBarbers.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBarbers.map((barber) => (
            <div key={barber.id} className="group rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                {/* Avatar/Image */}
                <div className="flex-shrink-0">
                  {barber.image || barber.photo ? (
                    <img 
                      src={barber.image || barber.photo} 
                      alt={barber.name}
                      className="h-16 w-16 rounded-full object-cover border-2 border-primary"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border-2 border-primary/20">
                      <Scissors className="h-8 w-8 text-primary" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-foreground truncate">{barber.name}</h3>
                  <p className="text-sm text-muted flex items-center gap-1 mt-1">
                    <Briefcase className="h-3 w-3" />
                    {barber.specialty || barber.specialization || 'General'}
                  </p>
                  
                  {/* Rating */}
                  <div className="mt-2 flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-foreground">{barber.rating || 0}</span>
                    <span className="text-xs text-muted">
                      ({barber.review_count || barber.total_reviews || 0} reviews)
                    </span>
                  </div>

                  {/* Experience */}
                  {barber.experience_years && (
                    <p className="text-xs text-muted mt-2">
                      {barber.experience_years} years experience
                    </p>
                  )}

                  {/* Status */}
                  <div className="mt-3">
                    <StatusBadge status={barber.status} />
                  </div>
                </div>
              </div>

              {/* Bio */}
              {barber.bio && (
                <p className="mt-4 text-sm text-muted line-clamp-2">
                  {barber.bio}
                </p>
              )}

              {/* Actions */}
              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEditBarber(barber)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                >
                  <Edit2 className="h-4 w-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleViewBarber(barber)}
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
          icon={Scissors}
          title={searchTerm ? 'No barbers found' : 'No barbers yet'}
          description={searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first barber'}
          action={!searchTerm ? { label: 'Add Barber', onClick: handleAddBarber } : undefined}
        />
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedBarber ? 'Edit Barber' : 'Add New Barber'}
        size="lg"
      >
        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter barber name"
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          {/* Specialty */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Specialty <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              placeholder="e.g., Classic Cut, Modern Style, Beard Specialist"
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          {/* Experience Years */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Experience (Years)
            </label>
            <input
              type="number"
              min="0"
              max="50"
              value={formData.experience_years}
              onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) || 0 })}
              placeholder="Enter years of experience"
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Enter location"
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
                  className="h-20 w-20 rounded-full object-cover border-2 border-primary"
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
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
              className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            {selectedBarber && (
              <button
                onClick={() => handleDeleteBarber(selectedBarber.id)}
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
              onClick={handleSaveBarber}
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
                  {selectedBarber ? 'Update' : 'Create'}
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
        title="Barber Details"
        size="lg"
      >
        {selectedBarber && (
          <div className="space-y-6">
            {/* Header with Image */}
            <div className="flex items-start gap-6 pb-6 border-b">
              <div className="flex-shrink-0">
                {selectedBarber.image || selectedBarber.photo ? (
                  <img 
                    src={selectedBarber.image || selectedBarber.photo} 
                    alt={selectedBarber.name}
                    className="h-24 w-24 rounded-full object-cover border-4 border-primary"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 border-4 border-primary/20">
                    <Scissors className="h-12 w-12 text-primary" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground">{selectedBarber.name}</h3>
                <p className="text-muted flex items-center gap-2 mt-1">
                  <Briefcase className="h-4 w-4" />
                  {selectedBarber.specialty || selectedBarber.specialization || 'General'}
                </p>
                <div className="mt-3">
                  <StatusBadge status={selectedBarber.status} />
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <div className="flex items-center justify-center gap-1 text-yellow-500 mb-1">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="text-xl font-bold text-foreground">{selectedBarber.rating || 0}</span>
                </div>
                <p className="text-xs text-muted">Rating</p>
              </div>
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <p className="text-xl font-bold text-foreground">{selectedBarber.review_count || selectedBarber.total_reviews || 0}</p>
                <p className="text-xs text-muted">Reviews</p>
              </div>
              <div className="rounded-lg bg-primary/5 p-4 text-center">
                <p className="text-xl font-bold text-foreground">{selectedBarber.experience_years || 0}</p>
                <p className="text-xs text-muted">Years Experience</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4">
              {selectedBarber.bio && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Bio</h4>
                  <p className="text-sm text-muted leading-relaxed">{selectedBarber.bio}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">ID</h4>
                  <p className="text-sm text-muted">{selectedBarber.id}</p>
                </div>
                {selectedBarber.created_at && (
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-1">Joined</h4>
                    <p className="text-sm text-muted">{new Date(selectedBarber.created_at).toLocaleDateString()}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t">
              <button
                onClick={() => {
                  handleCloseModal()
                  handleEditBarber(selectedBarber)
                }}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-colors"
              >
                <Edit2 className="h-4 w-4" />
                Edit Barber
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
