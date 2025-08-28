import React, { lazy } from 'react'
import { RouteObject } from 'react-router-dom'

const HomePage = lazy(() => import('@/pages/HomePage'))
// const FlowEditor = lazy(() => import('@/pages/FlowEditor'))
const FlowDesigner = lazy(() => import('@/pages/FlowDesigner'))

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  // {
  //   path: '/editor',
  //   element: <FlowEditor />,
  // },
  {
    path: '/editor',
    element: <FlowDesigner />,
  },
]
