import { Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import ListingStudio from './components/ListingStudio'
import TenantMatching from './components/TenantMatching'
import IncomeOperations from './components/IncomeOperations'
import Maintenance from './components/Maintenance'
import ResidentPortal from './components/ResidentPortal'
import Analytics from './components/Analytics'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/listing-studio" element={<ListingStudio />} />
        <Route path="/tenant-matching" element={<TenantMatching />} />
        <Route path="/income-operations" element={<IncomeOperations />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/resident-portal" element={<ResidentPortal />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </div>
  )
}

export default App