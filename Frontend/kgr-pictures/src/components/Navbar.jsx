import { useState } from 'react'

export default function Navbar({ onAuthClick, onUploadClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 navbar-sticky bg-elevated/95 backdrop-blur-sm border-b border-subtle">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-display text-xl font-bold" style={{ color: 'var(--accent)' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
            <circle cx="12" cy="13" r="4"></circle>
          </svg>
          <span>KGR.Pictures</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-muted hover:text-[var(--fg)] transition-colors">Galería</a>
          <a href="#" className="text-sm font-medium text-muted hover:text-[var(--fg)] transition-colors">Álbumes</a>
          <a href="#" className="text-sm font-medium text-muted hover:text-[var(--fg)] transition-colors">Populares</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 rounded-lg btn-ghost"
            aria-label="Menú"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <button
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg btn-ghost text-sm font-medium"
            onClick={onAuthClick}
          >
            Iniciar sesión
          </button>
          <button
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg btn-primary text-sm font-medium"
            onClick={onAuthClick}
          >
            Registrarse
          </button>
          <button
            className="md:hidden p-2 rounded-lg btn-primary"
            aria-label="Subir foto"
            onClick={onUploadClick}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-elevated border-b border-subtle animate-fade-in">
          <div className="px-4 py-3 space-y-2">
            <a href="#" className="block px-3 py-2 text-sm font-medium text-muted hover:text-[var(--fg)] rounded-lg hover:bg-[var(--accent-light)] transition-colors">Galería</a>
            <a href="#" className="block px-3 py-2 text-sm font-medium text-muted hover:text-[var(--fg)] rounded-lg hover:bg-[var(--accent-light)] transition-colors">Álbumes</a>
            <a href="#" className="block px-3 py-2 text-sm font-medium text-muted hover:text-[var(--fg)] rounded-lg hover:bg-[var(--accent-light)] transition-colors">Populares</a>
            <div className="pt-2 border-t border-subtle">
              <button onClick={() => { onAuthClick(); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 text-sm font-medium btn-ghost rounded-lg">Iniciar sesión</button>
              <button onClick={() => { onAuthClick(); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 text-sm font-medium btn-primary rounded-lg mt-2">Registrarse</button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}