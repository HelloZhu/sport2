import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ScenePage from './pages/ScenePage'
import ComparePage from './pages/ComparePage'
import HowToPage from './pages/HowToPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/scene/:scenarioId" element={<ScenePage />} />
        <Route path="/compare/:scenarioId" element={<ComparePage />} />
        <Route path="/how-to/:slug" element={<HowToPage />} />
      </Routes>
    </Layout>
  )
}
