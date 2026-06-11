'use client'

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6 shadow-sm">
      {/* Left side - Empty for spacing */}
      <div></div>

      {/* Right side - Date only */}
      <div className="flex items-center">
        <div className="text-sm font-medium text-foreground">
          {new Date().toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>
    </header>
  )
}
