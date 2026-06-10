interface StatusBadgeProps {
  status: string
  type?: 'booking' | 'order' | 'user' | 'product' | 'service'
}

export function StatusBadge({ status, type = 'booking' }: StatusBadgeProps) {
  const getStatusColor = () => {
    const lowerStatus = status.toLowerCase()
    
    // Common statuses
    if (lowerStatus === 'active') return 'bg-green-100 text-green-800'
    if (lowerStatus === 'inactive') return 'bg-gray-100 text-gray-800'
    if (lowerStatus === 'pending') return 'bg-yellow-100 text-yellow-800'
    if (lowerStatus === 'cancelled') return 'bg-red-100 text-red-800'
    if (lowerStatus === 'completed') return 'bg-blue-100 text-blue-800'
    
    // Booking specific
    if (lowerStatus === 'confirmed') return 'bg-green-100 text-green-800'
    if (lowerStatus === 'in_progress') return 'bg-purple-100 text-purple-800'
    
    // Order specific
    if (lowerStatus === 'processing') return 'bg-blue-100 text-blue-800'
    if (lowerStatus === 'shipped') return 'bg-purple-100 text-purple-800'
    
    return 'bg-gray-100 text-gray-800'
  }

  const formatStatus = (str: string) => {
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
