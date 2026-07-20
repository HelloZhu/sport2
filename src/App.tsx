import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ScenePage from './pages/ScenePage'
import ComparePage from './pages/ComparePage'
import HowToPage from './pages/HowToPage'
import TopicPageView from './pages/TopicPageView'
import VersusPageView from './pages/VersusPageView'
import GuidesIndexPage from './pages/GuidesIndexPage'
import PrivacyPage from './pages/PrivacyPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/scene/:scenarioId" element={<ScenePage />} />
        <Route path="/compare/:scenarioId" element={<ComparePage />} />
        <Route path="/how-to/:slug" element={<HowToPage />} />
        <Route path="/guides" element={<GuidesIndexPage />} />
        <Route path="/best-ai-for-:scenarioId/:topic" element={<TopicPageView />} />
        <Route path="/vs/:slug" element={<VersusPageView />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Layout>
  )
}
