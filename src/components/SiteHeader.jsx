import { Link, NavLink } from 'react-router-dom'
import { Menu, ShieldCheck } from 'lucide-react'
import Brand from './Brand'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>

          <Link to="/#how-it-works">How it works</Link>
          
          <Link className="nav-track" to="/track">Track a request</Link>
        </nav>
        <Link className="button button-primary header-cta" to="/upload">
          <ShieldCheck size={18} /> Start printing
        </Link>
        <button className="mobile-menu" aria-label="Menu"><Menu /></button>
      </div>
    </header>
  )
}
