# TuneTokens — Solana Music Tokenization MVP

A minimal React + Vite + Tailwind app that showcases a music tokenization concept on Solana. Connect your wallet and explore mock songs to invest in.

## Tech
- React 18 + Vite
- Tailwind CSS 3
- Solana wallet adapter (Phantom, Solflare)

## Getting Started

### 1) Install dependencies
```bash
npm install
```

### 2) Run the dev server
```bash
npm run dev
```
Then open the printed local URL in your browser.

### 3) Build for production
```bash
npm run build
npm run preview
```

## Solana
- Network: Devnet (`https://api.devnet.solana.com`)
- Wallet button: top right (Phantom or Solflare via wallet adapter)

## Project Structure
```
src/
  App.jsx                # Providers + layout
  main.jsx               # React root
  styles/index.css       # Tailwind styles
  components/
    Header.jsx           # Nav bar + WalletMultiButton
    SongCard.jsx         # Reusable song card
  pages/
    HomePage.jsx         # Landing page + grid
  data/
    mockSongs.js         # Mock data for songs
```

## Notes
- The "Invest Now" button simply logs a message to the console for this MVP.
- Tailwind uses a dark theme and responsive layout.
