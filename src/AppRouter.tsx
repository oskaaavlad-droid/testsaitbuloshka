import { BrowserRouter, HashRouter } from 'react-router-dom'
import type { ReactNode } from 'react'

/**
 * GitHub Pages can't rewrite deep links to index.html, so the deployment there
 * uses hash routing (/testsaitbuloshka/#/catalog) — set HASH_ROUTING=1 at build
 * time. Everything else (local dev, a normal server) keeps clean paths.
 */
const useHash = import.meta.env.VITE_HASH_ROUTING === '1'

export default function AppRouter({ children }: { children: ReactNode }) {
  if (useHash) return <HashRouter>{children}</HashRouter>
  return <BrowserRouter>{children}</BrowserRouter>
}
