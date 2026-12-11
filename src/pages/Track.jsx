import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Search, FileText, Store, Clock3 } from 'lucide-react'
import { findJob } from '../utils/jobs'

export default function Track() {
  const [params] = useSearchParams()
  const [reference, setReference] = useState(params.get('reference') || '')
  const [job, setJob] = useState(null)
  const [searched, setSearched] = useState(false)
  useEffect(() => { if (params.get('reference')) { setJob(findJob(params.get('reference'))); setSearched(true) } }, [params])
  function search(event) {
    event.preventDefault()
    setJob(findJob(reference.trim()))
    setSearched(true)
  }
  return <div className="page-shell"><div className="container narrow-container">
    <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to home</Link>
    <div className="page-heading"><span className="eyebrow">REQUEST STATUS</span><h1>Track your request</h1><p>Enter the reference number provided after submitting your request.</p></div>
    <form className="track-form" onSubmit={search}><label htmlFor="reference">Reference number</label><div className="track-input-row"><input id="reference" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Example: SMPS-2026-1234" required /><button className="button button-primary" type="submit"><Search size={18} /> Find request</button></div></form>
    {searched && (job ? <div className="track-result"><div className="result-heading"><div><small>REQUEST FOUND</small><h2>{job.reference}</h2></div><span className="status-pill">{job.status}</span></div><div className="summary-list"><div><span><FileText size={17} /> Document</span><strong>{job.fileName}</strong></div><div><span><Store size={17} /> Printing shop</span><strong>{job.shopName}</strong></div><div><span><Clock3 size={17} /> Submitted</span><strong>{job.submittedAt}</strong></div><div><span>Print settings</span><strong>{job.copies} copy/copies · {job.paper} · {job.color}</strong></div></div><p className="prototype-warning">Request status will update here when the printing shop is connected to the system.</p></div> : <div className="not-found"><Search size={23} /><strong>No matching request was found.</strong><p>Check the reference number and try again. Only requests created on this browser are available at this stage.</p></div>)}
  </div></div>
}
