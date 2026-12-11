
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/global.css'
import ScrollToSection from './components/ScrollToSection'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/Bontoc-SMPS">
    <ScrollToSection />
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
