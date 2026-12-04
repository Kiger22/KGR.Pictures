import { useState } from 'react'

const photos = [
  {
    id: 1,
    title: 'Atardecer en los Pirineos',
    album: 'Naturaleza',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=450&fit=crop',
    user: 'photo_lover',
    avatar: 'mountain',
    timeAgo: 'Hace 2 horas',
    likes: 24,
    isLiked: false
  },
  {
    id: 2,
    title: 'Mañana perfecta',
    album: 'Cotidiano',
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=450&fit=crop',
    user: 'coffee_diaries',
    avatar: 'coffee',
    timeAgo: 'Hace 5 horas',
    likes: 156,
    isLiked: true
  },
  {
    id: 3,
    title: 'Luces de la ciudad',
    album: 'Urbano',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=450&fit=crop',
    user: 'urban_explorer',
    avatar: 'city',
    timeAgo: 'Ayer',
    likes: 89,
    isLiked: false
  },
  {
    id: 4,
    title: 'Bosque encantado',
    album: 'Naturaleza',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=450&fit=crop',
    user: 'nature_walker',
    avatar: 'forest',
    timeAgo: 'Ayer',
    likes: 67,
    isLiked: false
  },
  {
    id: 5,
    title: 'Playa al amanecer',
    album: 'Viajes',
    imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=450&fit=crop',
    user: 'beach_lover',
    avatar: 'beach',
    timeAgo: 'Hace 2 días',
    likes: 203,
    isLiked: true
  },
  {
    id: 6,
    title: 'Ruta en moto',
    album: 'Aventuras',
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=450&fit=crop',
    user: 'road_tripper',
    avatar: 'bike',
    timeAgo: 'Hace 3 días',
    likes: 45,
    isLiked: false
  }
]

export default function GallerySection({ onLike, onPhotoClick }) {
  const [photoList, setPhotoList] = useState(photos)
  const [filter, setFilter] = useState('all')

  const handleLike = (e, photoId) => {
    e.stopPropagation()
    setPhotoList(prev => prev.map(photo => {
      if (photo.id === photoId) {
        const newLikes = photo.isLiked ? photo.likes - 1 : photo.likes + 1
        onLike?.(photoId, photo.likes)
        return { ...photo, likes: newLikes, isLiked: !photo.isLiked }
      }
      return photo
    }))
  }

  const filteredPhotos = photoList.filter(photo => {
    if (filter === 'all') return true
    if (filter === 'recent') return photo.timeAgo.includes('hora') || photo.timeAgo.includes('Ayer')
    if (filter === 'popular') return photo.likes > 100
    if (filter === 'public') return true
    return true
  })

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8 animate-fade-in stagger-1">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold font-display">Explora la galería</h2>
          <p className="mt-1 text-muted">Fotos recientes de la comunidad</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="input-field px-3 py-2 rounded-lg text-sm"
            aria-label="Filtrar por"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">Todas las fotos</option>
            <option value="recent">Más recientes</option>
            <option value="popular">Más likes</option>
            <option value="public">Públicas</option>
          </select>
          <button className="btn-ghost p-2 rounded-lg focus-ring" aria-label="Vista de cuadrícula">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1"></rect>
              <rect x="14" y="3" width="7" height="7" rx="1"></rect>
              <rect x="3" y="14" width="7" height="7" rx="1"></rect>
              <rect x="14" y="14" width="7" height="7" rx="1"></rect>
            </svg>
          </button>
          <button className="btn-ghost p-2 rounded-lg focus-ring" aria-label="Vista de lista">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid photo-grid gap-4 scrollbar-thin" role="list">
        {filteredPhotos.map((photo, index) => (
          <article
            key={photo.id}
            className={`photo-card bg-elevated rounded-card overflow-hidden shadow-card border border-subtle transition-smooth hover:shadow-card-hover animate-fade-in stagger-${index + 1}`}
            role="listitem"
            onClick={() => onPhotoClick?.(photo.title)}
            style={{ cursor: 'pointer' }}
          >
            <div className="relative aspect-photo overflow-hidden">
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full aspect-cover"
                loading="lazy"
              />
              <div className="photo-overlay absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                <div className="w-full flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{photo.title}</h3>
                    <p className="text-sm text-white/80">Álbum: {photo.album}</p>
                  </div>
                  <button
                    className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors focus-ring"
                    aria-label="Dar like"
                    onClick={(e) => handleLike(e, photo.id)}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={photo.isLiked ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    <span className="ml-1 text-sm font-medium">{photo.likes}</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${photo.avatar}`}
                    alt={photo.user}
                    className="w-8 h-8 rounded-full border border-subtle"
                  />
                  <span className="text-sm font-medium">{photo.user}</span>
                </div>
                <span className="text-xs text-muted">{photo.timeAgo}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 text-center animate-fade-in">
        <button className="btn-ghost px-6 py-3 rounded-lg font-medium border border-subtle focus-ring">
          Cargar más fotos
        </button>
      </div>
    </section>
  )
}