import Brand from './Brand'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand compact />
        <p>Municipality of Bontoc · Mountain Province</p>
        <span>SMPS Version 1</span>
      </div>
    </footer>
  )
}
