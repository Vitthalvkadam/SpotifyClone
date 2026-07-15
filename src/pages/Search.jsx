import { useMemo, useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { useMusic } from '../context/MusicContext'
import SongCard from '../components/SongCard'

export default function Search() {
  const { library } = useMusic()
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState('all') // all | songs | artists | uploads

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    let pool = library
    if (scope === 'uploads') pool = pool.filter((s) => s.uploadedBy === 'you')
    if (!q) return scope === 'uploads' ? pool : []
    return pool.filter((s) => {
      if (scope === 'artists') return s.artist.toLowerCase().includes(q)
      return (
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.album.toLowerCase().includes(q)
      )
    })
  }, [library, query, scope])

  const scopes = [
    { id: 'all', label: 'All' },
    { id: 'songs', label: 'Songs' },
    { id: 'artists', label: 'Artists' },
    { id: 'uploads', label: 'Your uploads' },
  ]

  return (
    <div className="px-4 lg:px-6 py-4 pb-10">
      <div className="relative max-w-xl mb-5">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What do you want to listen to?"
          className="w-full bg-base-panel rounded-full pl-11 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
        {scopes.map((s) => (
          <button
            key={s.id}
            onClick={() => setScope(s.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              scope === s.id ? 'bg-white text-black' : 'bg-base-panel text-muted hover:text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {query.trim() === '' && scope !== 'uploads' ? (
        <p className="text-muted text-sm">Start typing to search songs, artists, and albums.</p>
      ) : results.length === 0 ? (
        <p className="text-muted text-sm">No results for "{query}".</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {results.map((song) => (
            <SongCard key={song.id} song={song} queue={results} />
          ))}
        </div>
      )}
    </div>
  )
}
