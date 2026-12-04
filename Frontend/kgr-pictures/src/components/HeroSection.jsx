export default function HeroSection({ onAuthClick }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto animate-fade-in">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]"></span>
          </span>
          <span>Beta v0.1 - En desarrollo</span>
        </span>

        <h1 className="mt-6 text-4xl md:text-6xl font-bold font-display tracking-tight leading-tight">
          Tu galería de fotos,<br />
          <span style={{ color: 'var(--accent)' }}>organizada y compartida</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
          Crea álbumes, comparte recuerdos con amigos y descubre fotos increíbles.
          Sube, organiza y revive tus mejores momentos en un solo lugar.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            className="btn-primary px-8 py-3 rounded-lg font-semibold text-base shadow-lg focus-ring"
            onClick={onAuthClick}
          >
            Comenzar gratis
          </button>
          <button
            className="btn-ghost px-8 py-3 rounded-lg font-semibold text-base border border-subtle focus-ring"
          >
            Ver demo
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6" role="list">
        <div className="bg-elevated rounded-card p-6 shadow-card border border-subtle animate-fade-in stagger-1" role="listitem">
          <div className="text-3xl md:text-4xl font-bold font-display" style={{ color: 'var(--accent)' }}>12.4K+</div>
          <div className="mt-1 text-sm text-muted">Fotos subidas</div>
        </div>
        <div className="bg-elevated rounded-card p-6 shadow-card border border-subtle animate-fade-in stagger-2" role="listitem">
          <div className="text-3xl md:text-4xl font-bold font-display" style={{ color: 'var(--accent)' }}>3.2K+</div>
          <div className="mt-1 text-sm text-muted">Álbumes creados</div>
        </div>
        <div className="bg-elevated rounded-card p-6 shadow-card border border-subtle animate-fade-in stagger-3" role="listitem">
          <div className="text-3xl md:text-4xl font-bold font-display" style={{ color: 'var(--accent)' }}>890+</div>
          <div className="mt-1 text-sm text-muted">Usuarios activos</div>
        </div>
        <div className="bg-elevated rounded-card p-6 shadow-card border border-subtle animate-fade-in stagger-4" role="listitem">
          <div className="text-3xl md:text-4xl font-bold font-display" style={{ color: 'var(--accent)' }}>99.9%</div>
          <div className="mt-1 text-sm text-muted">Uptime garantizado</div>
        </div>
      </div>
    </section>
  )
}