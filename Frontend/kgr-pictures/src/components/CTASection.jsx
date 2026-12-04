export default function CTASection({ onAuthClick }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div
        className="bg-elevated rounded-2xl p-8 md:p-12 text-center shadow-card border border-subtle animate-fade-in"
        style={{ background: 'linear-gradient(135deg, var(--bg-elevated) 0%, var(--accent-light) 100%)' }}
      >
        <h2 className="text-2xl md:text-3xl font-bold font-display">¿Listo para compartir tus fotos?</h2>
        <p className="mt-4 text-muted max-w-xl mx-auto">
          Únete a miles de fotógrafos que ya usan KGR.Pictures. Gratis para empezar.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            className="btn-primary px-8 py-3 rounded-lg font-semibold text-base shadow-lg focus-ring"
            onClick={onAuthClick}
          >
            Crear mi cuenta
          </button>
          <button className="btn-ghost px-8 py-3 rounded-lg font-semibold text-base border border-subtle focus-ring">
            Saber más
          </button>
        </div>
      </div>
    </section>
  )
}