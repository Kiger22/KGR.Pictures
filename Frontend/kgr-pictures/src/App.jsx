import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import GallerySection from './components/GallerySection'
import FeaturesSection from './components/FeaturesSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import UploadModal from './components/UploadModal'
import ToastContainer from './components/ToastContainer'

function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  const showToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 4000)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  return (
    <div className="min-h-screen">
      <Navbar
        onAuthClick={() => setAuthModalOpen(true)}
        onUploadClick={() => setUploadModalOpen(true)}
      />

      <main className="pt-20">
        <HeroSection onAuthClick={() => setAuthModalOpen(true)} />

        <GallerySection
          onLike={(photoId, currentLikes) => {
            showToast(`¡Te gusta esta foto! (${currentLikes + 1} likes)`, 'success')
          }}
          onPhotoClick={(title) => {
            showToast(`Abriendo: ${title}`, 'info')
          }}
        />

        <FeaturesSection />

        <CTASection onAuthClick={() => setAuthModalOpen(true)} />
      </main>

      <Footer />

      {authModalOpen && (
        <AuthModal
          onClose={() => setAuthModalOpen(false)}
          onSuccess={(message) => {
            showToast(message, 'success')
            setAuthModalOpen(false)
          }}
        />
      )}

      {uploadModalOpen && (
        <UploadModal
          onClose={() => setUploadModalOpen(false)}
          onUploadComplete={(count) => {
            showToast(`¡${count} fotos subidas con éxito!`, 'success')
            setUploadModalOpen(false)
          }}
        />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}

export default App