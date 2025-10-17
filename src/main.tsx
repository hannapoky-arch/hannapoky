import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './site/Layout'
import Home from './site/pages/Home'
import IndexList from './site/pages/IndexList'
import ProjectDetail from './site/pages/ProjectDetail'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/research', element: <IndexList kind="research" /> },
      { path: '/work', element: <IndexList kind="work" /> },
      { path: '/research/:slug', element: <ProjectDetail /> },
      { path: '/work/:slug', element: <ProjectDetail /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
