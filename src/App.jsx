import { Navigate, Route, Routes } from 'react-router-dom'
import CountdownPage from './pages/CountdownPage.jsx'
import CelebrationPage from './pages/CelebrationPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CountdownPage />} />
      <Route path="/celebrate" element={<CelebrationPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
