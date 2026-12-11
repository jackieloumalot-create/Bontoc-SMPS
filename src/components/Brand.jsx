
import { Link } from 'react-router-dom'

export default function Brand({ compact = false }) {
  return (
    <Link
      className={`brand ${compact ? 'brand-compact' : ''}`}
      to="/"
      aria-label="SMPS home"
    >
      <img
        src={`${import.meta.env.BASE_URL}images/bontoc-seal.png`}
        alt="Municipality of Bontoc seal"
      />
      <span>
        <strong>SMPS</strong>
        {!compact && <small>Secure Municipal Printing System</small>}
      </span>
    </Link>
  )
}
