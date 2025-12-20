import { Routes, Route } from 'react-router-dom'
import IndexPage from './pages/index'
import ImprintPage from './pages/imprint'
import PrivacyPage from './pages/privacy'
import NotFoundPage from './pages/404'

function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />
      <Route path="/imprint" element={<ImprintPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App