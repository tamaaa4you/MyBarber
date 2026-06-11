interface StatusBadgeProps {
  status: string
  type?: 'booking' | 'order' | 'user' | 'product' | 'service'
}

export function StatusBadge({ status, type = 'booking' }: StatusBadgeProps) {
  const getStatusColor = () => {
    const lowerStatus = status.toLowerCase()
    
    // Common statuses - using darker text colors for better visibility
    if (lowerStatus === 'active') return 'bg-green-100 text-green-800 border border-green-200'
    if (lowerStatus === 'inactive') return 'bg-gray-200 text-gray-900 border border-gray-300'
    if (lowerStatus === 'pending') return 'bg-yellow-100 text-yellow-900 border border-yellow-200'
    if (lowerStatus === 'cancelled') return 'bg-red-100 text-red-900 border border-red-200'
    if (lowerStatus === 'completed') return 'bg-green-100 text-green-900 border border-green-200'
    
    // Booking specific
    if (lowerStatus === 'confirmed') return 'bg-green-100 text-green-900 border border-green-200'
    if (lowerStatus === 'in_progress') return 'bg-purple-100 text-purple-900 border border-purple-200'
    
    // Order specific
    if (lowerStatus === 'processing') return 'bg-blue-100 text-blue-900 border border-blue-200'
    
    // Legacy statuses (map to completed)
    if (lowerStatus === 'shipped' || lowerStatus === 'delivered') {
      return 'bg-green-100 text-green-900 border border-green-200'
    }
    
    return 'bg-gray-200 text-gray-900 border border-gray-300'
  }

  const formatStatus = (str: string) => {
    const lowerStatus = str.toLowerCase()
    
    // Map legacy statuses to new ones
    if (lowerStatus === 'shipped' || lowerStatus === 'delivered') {
      return 'Completed'
    }
    
    return str
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
  }

  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusColor()}`}>
      {formatStatus(status)}
    </span>
  )
}
