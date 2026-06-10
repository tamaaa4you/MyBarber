export default function TestPage() {
  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>CSS Test Page</h1>
      
      {/* Test 1: Inline Styles (Should always work) */}
      <div style={{
        background: '#6F4E37',
        color: 'white',
        padding: '20px',
        borderRadius: '16px',
        marginBottom: '20px'
      }}>
        ✅ Test 1: Inline Styles - If you see brown background, inline styles work
      </div>

      {/* Test 2: Basic Tailwind */}
      <div className="bg-blue-500 text-white p-5 rounded-lg mb-5">
        🔵 Test 2: Basic Tailwind - If you see blue background, Tailwind works
      </div>

      {/* Test 3: CSS Variables */}
      <div style={{
        background: 'hsl(var(--primary))',
        color: 'hsl(var(--primary-foreground))',
        padding: '20px',
        borderRadius: '16px',
        marginBottom: '20px'
      }}>
        🎨 Test 3: CSS Variables - If you see brown, CSS variables work
      </div>

      {/* Test 4: Tailwind with Custom Colors */}
      <div className="bg-primary text-primary-foreground p-5 rounded-2xl mb-5">
        ☕ Test 4: Tailwind + Custom Colors - If you see coffee brown, custom colors work
      </div>

      {/* Test 5: Complex Tailwind */}
      <div className="bg-card border border-border rounded-2xl shadow-md p-6 mb-5">
        📦 Test 5: Complex Tailwind - If you see white card with border and shadow, full styling works
      </div>

      {/* Debug Info */}
      <div style={{
        background: '#f0f0f0',
        padding: '20px',
        borderRadius: '8px',
        fontFamily: 'monospace'
      }}>
        <h2 style={{ marginBottom: '10px', fontWeight: 'bold' }}>Debug Info:</h2>
        <p>• Check browser console (F12) for errors</p>
        <p>• In console, run: getComputedStyle(document.documentElement).getPropertyValue('--primary')</p>
        <p>• Expected result: "25 31% 33%"</p>
      </div>
    </div>
  )
}
