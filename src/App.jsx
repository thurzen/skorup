import { Navigate, Route, Routes } from 'react-router-dom'
import { useStore } from './store/store.js'
import Layout from './components/Layout.jsx'
import Onboarding from './pages/Onboarding.jsx'
import Diagnostic from './pages/Diagnostic.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Learn from './pages/Learn.jsx'
import ModulePage from './pages/ModulePage.jsx'
import Practice from './pages/Practice.jsx'
import ExamRunner from './pages/ExamRunner.jsx'
import Results from './pages/Results.jsx'
import History from './pages/History.jsx'
import Settings from './pages/Settings.jsx'

function RequireProfile({ children }) {
  const profile = useStore(s => s.profile)
  return profile ? children : <Navigate to="/onboarding" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/diagnostic" element={<RequireProfile><Diagnostic /></RequireProfile>} />
      <Route path="/exam/:examId" element={<RequireProfile><ExamRunner /></RequireProfile>} />
      <Route element={<RequireProfile><Layout /></RequireProfile>}>
        <Route index element={<Dashboard />} />
        <Route path="learn" element={<Learn />} />
        <Route path="learn/:moduleId" element={<ModulePage />} />
        <Route path="practice" element={<Practice />} />
        <Route path="results/:attemptId" element={<Results />} />
        <Route path="history" element={<History />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
