import { startTransition } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.tsx'

startTransition(() => {
  createRoot(document.getElementById('root')!).render(<App />)
})
