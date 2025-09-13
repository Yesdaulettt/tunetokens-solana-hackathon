import React from 'react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'

const Header = () => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-surface/60 bg-surface/80 border-b border-white/5">
      <div className="container-responsive flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-md bg-primary/20 grid place-items-center">
            <span className="text-primary font-bold">♪</span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight">TuneTokens</h1>
        </div>
        <div className="flex items-center gap-3">
          <WalletMultiButton className="!bg-primary !text-black hover:!bg-cyan-300" />
        </div>
      </div>
    </header>
  )
}

export default Header
