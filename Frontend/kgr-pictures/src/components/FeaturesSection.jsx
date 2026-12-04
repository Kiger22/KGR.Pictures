export default function FeaturesSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 bg-elevated/50 border-y border-subtle">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-2xl md:text-3xl font-bold font-display">Todo lo que necesitas</h2>
        <p className="mt-2 text-muted">Características diseñadas para fotógrafos</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Feature 1 */}
        <article className="bg-elevated rounded-card p-6 shadow-card border border-subtle transition-smooth hover:shadow-card-hover animate-fade-in stagger-1">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">Subida múltiple</h3>
          <p className="text-muted text-sm leading-relaxed">
            Arrastra y suelta hasta 10 fotos a la vez. Procesamiento en Cloudinary con optimización automática.
          </p>
        </article>

        {/* Feature 2 */}
        <article className="bg-elevated rounded-card p-6 shadow-card border border-subtle transition-smooth hover:shadow-card-hover animate-fade-in stagger-2">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">Álbumes compartidos</h3>
          <p className="text-muted text-sm leading-relaxed">
            Comparte álbumes con amigos o hazlos públicos. Control total sobre quién ve tus fotos.
          </p>
        </article>

        {/* Feature 3 */}
        <article className="bg-elevated rounded-card p-6 shadow-card border border-subtle transition-smooth hover:shadow-card-hover animate-fade-in stagger-3">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">Sistema de likes</h3>
          <p className="text-muted text-sm leading-relaxed">
            Da like a tus fotos favoritas. Descubre las más populares y conecta con otros fotógrafos.
          </p>
        </article>
      </div>
    </section>
  )
}