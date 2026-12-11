import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, ClipboardCopy, FileText, Printer, Search, ShieldCheck } from 'lucide-react'
import { findJob } from '../utils/jobs'

export default function Confirmation() {
  const { reference } = useParams()
  const job = findJob(reference)
  if (!job) return <div className="page-shell"><div className="container narrow-container"><div className="empty-state"><h1>Request not found</h1><Link to="/upload" className="button button-primary">Submit a document</Link></div></div></div>
  return <div className="page-shell"><div className="container narrow-container">
    <div className="confirmation-card">
      <div className="confirmation-icon"><CheckCircle2 size={38} /></div>
      <span className="eyebrow">REQUEST DETAILS</span>
      <h1>Your request details are ready.</h1>
      <p className="confirmation-lead">Keep this reference number. You can use it to check the sample status of your request.</p>
      <div className="reference-box"><small>YOUR REFERENCE NUMBER</small><strong>{job.reference}</strong><button type="button" className="copy-button" onClick={() => navigator.clipboard?.writeText(job.reference)}><ClipboardCopy size={16} /> Copy</button></div>
      <div className="summary-list">
        <div><span><FileText size={17} /> Document</span><strong>{job.fileName}</strong></div>
        <div><span><Printer size={17} /> Printing shop</span><strong>{job.shopName}</strong></div>
        <div><span>Copies</span><strong>{job.copies}</strong></div>
        <div><span>Paper / Color</span><strong>{job.paper} · {job.color}</strong></div>
        <div><span>Current status</span><strong className="status-pill">{job.status}</strong></div>
      </div>
      <div className="prototype-warning"><ShieldCheck size={18} /><p>This page has not sent a file or print job to the shop. You can use this reference to test request tracking on this device.</p></div>
      <div className="stacked-actions"><Link to={`/track?reference=${job.reference}`} className="button button-primary button-full"><Search size={17} /> Track this request</Link><Link to="/" className="button button-outline button-full">Return to home</Link></div>
    </div>
  </div></div>
}
