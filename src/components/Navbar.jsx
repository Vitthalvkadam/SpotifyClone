import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, ChevronLeft, ChevronRight, Search, UploadCloud } from 'lucide-react'

export default function Navbar({ onMenuClick }) {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 lg:px-6 py-3 bg-base-black/80 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <button className="lg:hidden text-muted hover:text-white" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={22} />
        </button>
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => navigate(-1)}
            className="bg-base-panel rounded-full p-1.5 text-white hover:bg-base-cardHover transition-colors"
            aria-label="Go back"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => navigate(1)}
            className="bg-base-panel rounded-full p-1.5 text-white hover:bg-base-cardHover transition-colors"
            aria-label="Go forward"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {location.pathname !== '/search' && (
          <button
            onClick={() => navigate('/search')}
            className="flex items-center gap-2 bg-base-panel hover:bg-base-cardHover transition-colors rounded-full pl-3 pr-4 py-1.5 text-sm text-muted"
          >
            <Search size={16} />
            Search
          </button>
        )}
      </div>

      <button
        onClick={() => navigate('/uploads')}
        className="flex items-center gap-2 bg-accent text-black font-semibold text-sm rounded-full px-4 py-1.5 hover:bg-accent-bright transition-colors"
      >
        <UploadCloud size={16} />
        <span className="hidden sm:inline">Add Song</span>
      </button>
    </header>
  )
}
