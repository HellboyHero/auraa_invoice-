import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import CreateInvoice from './pages/CreateInvoice'
import DailyInvoices from './pages/DailyInvoices'
import MonthlyInvoices from './pages/MonthlyInvoices'
import ServiceManagement from './pages/ServiceManagement'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen" style={{ backgroundColor: '#FFF8DC' }}>
          <Layout>
            <Routes>
              <Route path="/" element={<CreateInvoice />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/invoices/daily" element={<DailyInvoices />} />
              <Route path="/invoices/monthly" element={<MonthlyInvoices />} />
              <Route path="/services" element={<ServiceManagement />} />
            </Routes>
          </Layout>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#D4AF37',
                  secondary: '#fff',
                },
              },
            }}
          />
        </div>
      </Router>
    </AppProvider>
  )
}

export default App
