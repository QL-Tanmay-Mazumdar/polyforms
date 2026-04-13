import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    lazy: () => import('./pages/index')
  },
])

export default () => <RouterProvider router={router} />
