import { Routes, Route } from 'react-router-dom'

import MainLayout from '@/Layout/MainLayout'
import LandingPage from '@/pages/Landing'
import { AboutPage } from '@/pages/AboutMe/AboutPage'
import ArticlesPage from '@/pages/Articles/ArticlesPage'
import { ScrollToTop } from '@/components/ScrollToTop'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
        </Route>
      </Routes>
    </>
  )
}
