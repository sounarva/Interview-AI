import React, { useEffect } from 'react'
import "./App.css"
import { RouterProvider } from 'react-router'
import router from './app.routes'
import { useAuth } from '../features/auth/hooks/useAuth'

const App = () => {
  const { getMe } = useAuth()

  useEffect(() => {
    (async () => await getMe())()
  }, [])

  return (
    <RouterProvider router={router} />
  )
}

export default App