import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import WorkCategory from './pages/WorkCategory'
import CursorFX from './components/CursorFX'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <CursorFX />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works/:category" element={<WorkCategory />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}