import { useState } from 'react'

export default function AuthModal({ onClose, onSuccess }) {
  const [isLogin, setIsLogin] = useState(true)

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = isLogin
      ? '¡Bienvenido! (Demo - sin backend real)'
      : 'Cuenta creada (Demo - sin backend real)'
    onSuccess?.(message)
  }

  const switchMode = () => {
    setIsLogin(!isLogin)
  }

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="min-h-full flex items-center justify-center p-4">
        <div className="bg-elevated rounded-2xl shadow-xl w-full max-w-md animate-fade-in">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 id="modal-title" className="text-2xl font-bold font-display">
                {isLogin ? 'Iniciar sesión' : 'Crear cuenta'}
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg btn-ghost hover:bg-[var(--border)] focus-ring"
                aria-label="Cerrar"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="tabs mb-6 border-b border-subtle" role="tablist">
              <button
                role="tab"
                aria-selected={isLogin}
                className={`tab-btn px-4 py-2 font-medium text-sm border-b-2 ${
                  isLogin
                    ? 'text-[var(--accent)] border-[var(--accent)]'
                    : 'border-transparent text-muted hover:text-[var(--fg)]'
                }`}
                onClick={() => setIsLogin(true)}
              >
                Entrar
              </button>
              <button
                role="tab"
                aria-selected={!isLogin}
                className={`tab-btn px-4 py-2 font-medium text-sm border-b-2 ${
                  !isLogin
                    ? 'text-[var(--accent)] border-[var(--accent)]'
                    : 'border-transparent text-muted hover:text-[var(--fg)]'
                }`}
                onClick={() => setIsLogin(false)}
              >
                Registrarse
              </button>
            </div>

            {isLogin ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="input-field w-full px-4 py-2.5 rounded-lg text-sm"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-1">Contraseña</label>
                  <input
                    type="password"
                    id="password"
                    className="input-field w-full px-4 py-2.5 rounded-lg text-sm"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-2.5 rounded-lg font-semibold focus-ring">
                  Iniciar sesión
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="regUsername" className="block text-sm font-medium mb-1">Usuario</label>
                  <input
                    type="text"
                    id="regUsername"
                    className="input-field w-full px-4 py-2.5 rounded-lg text-sm"
                    placeholder="tu_usuario"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="regEmail" className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    id="regEmail"
                    className="input-field w-full px-4 py-2.5 rounded-lg text-sm"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="regPassword" className="block text-sm font-medium mb-1">Contraseña</label>
                  <input
                    type="password"
                    id="regPassword"
                    className="input-field w-full px-4 py-2.5 rounded-lg text-sm"
                    placeholder="••••••••"
                    required
                    minLength={6}
                  />
                </div>
                <div>
                  <label htmlFor="regName" className="block text-sm font-medium mb-1">Nombre completo</label>
                  <input
                    type="text"
                    id="regName"
                    className="input-field w-full px-4 py-2.5 rounded-lg text-sm"
                    placeholder="Tu Nombre"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full py-2.5 rounded-lg font-semibold focus-ring">
                  Crear cuenta
                </button>
              </form>
            )}

            <p className="mt-6 text-center text-sm text-muted">
              ¿No tienes cuenta?{' '}
              <button onClick={switchMode} className="font-medium" style={{ color: 'var(--accent)' }}>
                {isLogin ? 'Regístrate' : 'Inicia sesión'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}