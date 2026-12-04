import { useState, useRef, useCallback } from 'react'

export default function UploadModal({ onClose, onUploadComplete }) {
  const [selectedFiles, setSelectedFiles] = useState([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleFiles = useCallback((files) => {
    const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'))
    setSelectedFiles(prev => [...prev, ...imageFiles].slice(0, 10)) // Max 10
  }, [])

  const handleFileInput = (e) => {
    handleFiles(e.target.files)
    e.target.value = ''
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = () => {
    if (selectedFiles.length === 0) return
    onUploadComplete?.(selectedFiles.length)
  }

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="min-h-full flex items-center justify-center p-4">
        <div className="bg-elevated rounded-2xl shadow-xl w-full max-w-2xl animate-fade-in">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 id="upload-title" className="text-2xl font-bold font-display">Subir fotos</h2>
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

            <div
              className={`upload-zone rounded-card p-8 text-center ${
                isDragging ? 'active' : ''
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="mx-auto mb-4"
                style={{ color: 'var(--fg-muted)' }}
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
              <p className="text-muted mb-1">Arrastra y suelta tus fotos aquí</p>
              <p className="text-sm text-muted mb-4">o haz clic para seleccionar</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileInput}
                aria-label="Seleccionar archivos"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary px-6 py-2 rounded-lg focus-ring"
              >
                Seleccionar archivos
              </button>
            </div>

            {selectedFiles.length > 0 && (
              <div className="mt-6 space-y-3 max-h-60 overflow-y-auto scrollbar-thin">
                {selectedFiles.map((file, index) => {
                  const url = URL.createObjectURL(file)
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-[var(--bg)] rounded-lg border border-subtle animate-fade-in"
                    >
                      <img
                        src={url}
                        alt={file.name}
                        className="w-12 h-12 rounded-lg aspect-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <p className="text-xs text-muted">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        className="p-2 rounded-lg btn-ghost text-muted hover:text-red-500"
                        onClick={() => removeFile(index)}
                        aria-label="Eliminar"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18"></line>
                          <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                      </button>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={onClose}
                className="btn-ghost flex-1 py-2.5 rounded-lg font-medium focus-ring"
              >
                Cancelar
              </button>
              <button
                onClick={handleUpload}
                className="btn-primary flex-1 py-2.5 rounded-lg font-semibold focus-ring"
                disabled={selectedFiles.length === 0}
              >
                Subir ({selectedFiles.length})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}