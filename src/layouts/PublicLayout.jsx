import { Outlet } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import Footer from '../components/Footer'

export default function PublicLayout() {
  return (
    <>
      <SiteHeader />
      <main><Outlet /></main>
      <Footer />
    </>
  )
}
