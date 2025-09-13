import React from 'react'

const SongCard = ({ song }) => {
  const handleInvest = () => {
    // MVP action
    console.log(`Opening investment modal for ${song.title}`)
  }

  const handleImageError = (e) => {
    // Fallback to a placeholder if image fails to load
    e.target.src = 'https://via.placeholder.com/400x400/1e293b/22d3ee?text=♪'
  }

  return (
    <div className="card overflow-hidden group transition-transform duration-200 hover:-translate-y-0.5">
      <div className="aspect-square overflow-hidden bg-gray-800">
        <img
          src={song.imageUrl}
          alt={`${song.title} cover`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={handleImageError}
        />
      </div>
      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="text-lg font-semibold leading-tight">{song.title}</h3>
          <p className="text-sm text-gray-400">{song.artist}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-300">Token price</span>
          <span className="font-medium text-cyan-300">{song.price} SOL</span>
        </div>
        <button onClick={handleInvest} className="btn-primary mt-1">
          Invest Now
        </button>
      </div>
    </div>
  )
}

export default SongCard
