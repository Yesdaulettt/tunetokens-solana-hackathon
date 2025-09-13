import React, { useEffect, useState } from 'react'
import SongCard from '../components/SongCard'
import { mockSongs } from '../data/mockSongs'

const HomePage = () => {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setSongs(mockSongs)
      setLoading(false)
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      <section className="container-responsive pt-10 pb-6 sm:pt-14 sm:pb-10">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Invest in the Next Hit Song
          </h2>
          <p className="mt-3 text-gray-400">
            Buy tokens in emerging tracks and share in their streaming success. Connect your Solana wallet to get started.
          </p>
        </div>
      </section>

      <section className="container-responsive pb-16">
        {loading ? (
          <div className="text-gray-400">Loading songs…</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {songs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default HomePage
