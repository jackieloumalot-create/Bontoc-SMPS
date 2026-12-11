
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToSection() {
  const location = useLocation()

  useEffect(() => {
    if (location.pathname === '/' && location.hash === '#how-it-works') {
      document.getElementById('how-it-works')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [location])

  return null
}
