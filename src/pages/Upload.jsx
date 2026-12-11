import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, LockKeyhole, ShieldCheck, UploadCloud, X } from 'lucide-react'
import { DEMO_SHOP } from '../data/demo'
import { createReference, saveJob } from '../utils/jobs'

const MAX_FILE_SIZE = 20 * 1024 * 1024
const ACCEPTED = ['application/pdf', 'image/jpeg', 'image/png', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword']

export default function Upload() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const shopId = searchParams.get('shop')
  const [file, setFile] = useState(null)
  const [copies, setCopies] = useState(1)
  const [paper, setPaper] = useState('A4')
  const [color, setColor] = useState('Black and white')
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const shop = useMemo(() => shopId ? DEMO_SHOP : DEMO_SHOP, [shopId])

  function selectFile(selected) {
    setError('')
    if (!selected) return
    if (!ACCEPTED.includes(selected.type) && !/\.(pdf|png|jpe?g|docx?)$/i.test(selected.name)) {
      setError('This file type is not supported. Choose a PDF, image, or Word document.')
      return
    }
    if (selected.size > MAX_FILE_SIZE) {
      setError('The selected file is larger than 20 MB. Choose a smaller file.')
      return
    }
    setFile(selected)
  }

  function submitRequest(event) {
    event.preventDefault()
    if (!file) {
      setError('Please choose a document before continuing.')
      return
    }
    const reference = createReference()
    const job = {
      reference,
      fileName: file.name,
      fileSize: file.size,
      shopName: shop.name,
      status: 'Submitted',
      submittedAt: new Date().toLocaleString(),
      copies,
      paper,
      color,
      note: 'Front-end demonstration only. No document has been transmitted to a server or printer.',
    }
    saveJob(job)
    navigate(`/confirmation/${reference}`)
  }

  return (
    <div className="page-shell">
      <div className="container narrow-container">
        <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to home</Link>
        <div className="page-heading">
          <span className="eyebrow">CUSTOMER PRINT REQUEST</span>
          <h1>Submit a document</h1>
          <p>Choose a file and tell us how you would like it printed.</p>
        </div>

        <div className="shop-context"><span className="shop-dot" /><div><small>PRINTING SHOP</small><strong>{shop.name}</strong><span>{shop.location}</span></div></div>

        <form className="form-card" onSubmit={submitRequest}>
          <div className="form-section">
            <div className="form-section-heading"><span className="section-index">1</span><div><h2>Choose your document</h2><p>Select a file saved on your device.</p></div></div>
            <label className={`dropzone ${dragging ? 'dragging' : ''}`} onDragOver={(e) => { e.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); selectFile(e.dataTransfer.files?.[0]) }}>
              <input type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx" onChange={(e) => selectFile(e.target.files?.[0])} />
              {file ? <><span className="upload-symbol success"><CheckCircle2 size={27} /></span><strong>{file.name}</strong><small>{(file.size / 1024 / 1024).toFixed(2)} MB · Selected</small><span className="change-file">Choose a different file</span></> : <><span className="upload-symbol"><UploadCloud size={28} /></span><strong>Choose a file to upload</strong><small>Browse your device or drag and drop a file here</small><span className="browse-button">Browse files</span><small>PDF, JPG, PNG, DOC, DOCX · Maximum 20 MB</small></>}
            </label>
            {file && <button className="remove-file" type="button" onClick={() => setFile(null)}><X size={15} /> Remove selected file</button>}
            {error && <p className="form-error" role="alert">{error}</p>}
          </div>

          <div className="form-section">
            <div className="form-section-heading"><span className="section-index">2</span><div><h2>Printing preferences</h2><p>Select the options for your printout.</p></div></div>
            <div className="fields-grid">
              <label className="field"><span>Paper size</span><select value={paper} onChange={(e) => setPaper(e.target.value)}><option>A4</option><option>Letter</option><option>Legal</option></select></label>
              <label className="field"><span>Number of copies</span><input type="number" min="1" max="100" value={copies} onChange={(e) => setCopies(Math.max(1, Math.min(100, Number(e.target.value))))} /></label>
            </div>
            <fieldset className="radio-fieldset"><legend>Print color</legend><label className="radio-card"><input type="radio" name="color" value="Black and white" checked={color === 'Black and white'} onChange={(e) => setColor(e.target.value)} /><span><strong>Black and white</strong><small>Standard document printing</small></span></label><label className="radio-card"><input type="radio" name="color" value="Full color" checked={color === 'Full color'} onChange={(e) => setColor(e.target.value)} /><span><strong>Full color</strong><small>For documents with colored content</small></span></label></fieldset>
          </div>

          <div className="privacy-notice"><LockKeyhole size={19} /><p><strong>Your document deserves care.</strong><br />This page does not send your document to a shop or printer yet. File transfer and automatic deletion will be enabled when the system backend is connected.</p></div>
          <div className="form-actions"><Link to="/" className="button button-outline">Cancel</Link><button className="button button-primary" type="submit">Review and submit <ArrowRight size={18} /></button></div>
        </form>
        <div className="help-line"><ShieldCheck size={16} /> Never submit a document on a device you do not trust.</div>
      </div>
    </div>
  )
}
