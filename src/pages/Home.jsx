import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowRight, FileUp, LockKeyhole, QrCode, Search, ShieldCheck, Usb } from 'lucide-react'
import { DEMO_SHOP } from '../data/demo'

export default function Home() {
  const shopUploadUrl = `${window.location.origin}${import.meta.env.BASE_URL}upload?shop=${DEMO_SHOP.id}`

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><ShieldCheck size={17} /> MUNICIPAL PRINTING SERVICE</div>
            <h1>Printing made<br /><span>simple and secure.</span></h1>
            <p className="hero-lead">
              Submit your document through a participating printing shop in Bontoc.
              Scan the shop's QR code, choose your file, and set your printing preferences.
            </p>
            <div className="hero-actions">
              <Link to="/upload" className="button button-primary button-large">Upload a document <ArrowRight size={19} /></Link>
              <Link to="/track" className="button button-outline button-large"><Search size={18} /> Track a request</Link>
            </div>
            <div className="trust-note"><LockKeyhole size={17} /> Submitted files are intended for temporary processing.</div>
          </div>

          <aside className="qr-card" aria-label="Shop QR code">
            <div className="qr-card-heading">
              <span className="qr-icon"><QrCode size={21} /></span>
              <div>
                <strong>Scan to start</strong>
                <small>{DEMO_SHOP.name}</small>
              </div>
            </div>
            <div className="qr-code-frame">
              <QRCodeSVG value={shopUploadUrl} size={208} level="H" includeMargin />
            </div>
            <p className="qr-instruction">Open your phone camera and scan this code to go to the document upload page.</p>
            <Link to="/upload?shop=bontoc-central" className="qr-text-link">Open upload page on this device <ArrowRight size={16} /></Link>
          </aside>
        </div>
      </section>

      <section className="section process-section" id="how-it-works">
        <div className="container">
          <div className="section-heading section-heading-left">
            <span className="eyebrow">PRINTING PROCESS</span>
            <h2>At the printing shop</h2>
            <p>Have your file ready before you begin.</p>
          </div>
          <div className="process-list">
            <article className="process-row">
              <span className="process-number">1</span>
              <div><h3>Scan the shop's QR code</h3><p>Each participating shop displays its own code. Scanning it opens the correct upload page.</p></div>
            </article>
            <article className="process-row">
              <span className="process-number">2</span>
              <div><h3>Select your document</h3><p>Choose a file from your phone. If your file is on a USB drive, use the shop's designated terminal with the operator's assistance.</p></div>
            </article>
            <article className="process-row">
              <span className="process-number">3</span>
              <div><h3>Set your printing options</h3><p>Choose paper size, color or black and white, and the number of copies. Check the details before submitting.</p></div>
            </article>
            <article className="process-row">
              <span className="process-number">4</span>
              <div><h3>Keep your reference number</h3><p>Use the reference number to ask about or check the status of your print request.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="privacy-band">
        <div className="container privacy-inner">
          <div className="privacy-icon"><LockKeyhole size={28} /></div>
          <div>
            <h2>Your documents are not meant to stay in the system.</h2>
            <p>The planned service will process files temporarily and remove them after the print job is completed. Secure deletion will be enforced by the backend.</p>
          </div>
        </div>
      </section>

      <section className="section upload-options">
        <div className="container">
          <div className="section-heading section-heading-left">
            <span className="eyebrow">FILE SUBMISSION</span>
            <h2>Where is your document?</h2>
          </div>
          <div className="option-grid">
            <article className="option-card">
              <div className="option-icon"><FileUp size={23} /></div>
              <div><h3>On your mobile phone</h3><p>Scan the QR code at the shop and select the document saved on your phone.</p></div>
              <Link to="/upload">Upload from phone <ArrowRight size={16} /></Link>
            </article>
            <article className="option-card">
              <div className="option-icon"><Usb size={23} /></div>
              <div><h3>On a USB flash drive</h3><p>Connect your flash drive to the shop's designated submission terminal. The operator can assist you.</p></div>
              <span className="coming-note">USB terminal support will be added in a later stage.</span>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
