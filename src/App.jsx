
import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Home from './pages/Home'
import Upload from './pages/Upload'
import Confirmation from './pages/Confirmation'
import Track from './pages/Track'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/confirmation/:reference" element={<Confirmation />} />
        <Route path="/track" element={<Track />} />
      </Route>
    </Routes>
  )
}
