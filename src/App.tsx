import { Routes, Route } from 'react-router-dom'

import MainLayout from '@/Layout/MainLayout'
import LandingPage from '@/pages/Landing'

export default function App() {
  return (
    <Routes>
=      <Route element={<MainLayout />}>
=        <Route path="/" element={<LandingPage />} />
      </Route>
    </Routes>
  )
}
