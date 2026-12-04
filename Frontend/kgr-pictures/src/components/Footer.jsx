export default function Footer() {
  return (
    <footer className="border-t border-subtle py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <a href="#" className="flex items-center gap-2 font-display text-xl font-bold" style={{ color: 'var(--accent)' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
              <span>KGR.Pictures</span>
            </a>
            <p className="mt-4 text-sm text-muted">
              Tu galería de fotos personal. Organiza, comparte y revive tus mejores momentos.
            </p>
          </div>

          <nav>
            <h4 className="font-semibold mb-3">Producto</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Galería</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Álbumes</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Populares</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Precios</a></li>
            </ul>
          </nav>

          <nav>
            <h4 className="font-semibold mb-3">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Sobre nosotros</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Carreras</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Contacto</a></li>
            </ul>
          </nav>

          <nav>
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Privacidad</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Términos</a></li>
              <li><a href="#" className="hover:text-[var(--fg)] transition-colors">Cookies</a></li>
            </ul>
          </nav>
        </div>

        <div className="pt-8 border-t border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">© 2024 KGR.Pictures. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted hover:text-[var(--fg)] transition-colors" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
            <a href="#" className="text-muted hover:text-[var(--fg)] transition-colors" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"></path>
              </svg>
            </a>
            <a href="#" className="text-muted hover:text-[var(--fg)] transition-colors" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}