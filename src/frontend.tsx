import { startTransition } from 'react'
import { createRoot } from 'react-dom/client'

import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    lazy: () => import('./pages/index')
  },
  {
    path: '/dashboard',
    lazy: () => import('./pages/dashboard')
  },
])

const elem = document.getElementById('root')!

startTransition(() => {
  // https://bun.com/docs/bundler/hot-reloading#import-meta-hot-data
  (import.meta.hot.data.root ??= createRoot(elem)).render(<RouterProvider router={router} />)
})
