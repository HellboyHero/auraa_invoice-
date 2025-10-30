import React, { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { 
  TrendingUp, 
  FileText, 
  DollarSign, 
  Calendar,
  Users,
  Scissors,
  Eye,
  Download
} from 'lucide-react'
import { generateInvoicePDF } from '../utils/pdfGenerator'
import { format } from 'date-fns'

const Dashboard = () => {
  const { 
    loadInvoices, 
    loadDailyInvoices, 
    loadStats, 
    invoices, 
    dailyInvoices, 
    stats, 
    loading 
  } = useApp()
  
  const [recentInvoices, setRecentInvoices] = useState([])

  useEffect(() => {
    loadInvoices()
    loadDailyInvoices()
  }, [])

  useEffect(() => {
    if (invoices.length > 0) {
      setRecentInvoices(invoices.slice(0, 5))
    }
  }, [invoices])

  const handleDownloadPDF = async (invoice) => {
    try {
      const pdfUrl = `http://localhost:8000/api/invoices/${invoice.id}/pdf/`
      const response = await fetch(pdfUrl)
      if (!response.ok) {
        throw new Error('Failed to generate PDF')
      }
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Invoice_${invoice.invoice_number}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      toast.success('PDF downloaded successfully!')
    } catch (error) {
      console.error('Error downloading PDF:', error)
      toast.error('Failed to download PDF. Please try again.')
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'dd MMM yyyy')
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-elegant font-bold text-auraa-gold mb-2">
          {getGreeting()}, Welcome to Auraa Salon
        </h1>
        <p className="text-gray-600">
          Manage your salon invoices and track your business performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Invoices</p>
              <p className="text-2xl font-bold">{stats.total_invoices || 0}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Total Revenue</p>
              <p className="text-2xl font-bold">
                {formatCurrency(stats.total_revenue || 0)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">GST Collected</p>
              <p className="text-2xl font-bold">
                {formatCurrency(stats.total_gst || 0)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-200" />
          </div>
        </div>

        <div className="card bg-gradient-to-r from-auraa-gold to-auraa-dark-gold text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-auraa-light-gold text-sm font-medium">Today's Invoices</p>
              <p className="text-2xl font-bold">{dailyInvoices.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-auraa-light-gold" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Invoices */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-auraa-gold" />
              Recent Invoices
            </h2>
            <span className="text-sm text-gray-500">
              {recentInvoices.length} invoices
            </span>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-auraa-gold mx-auto"></div>
              <p className="text-gray-500 mt-2">Loading invoices...</p>
            </div>
          ) : recentInvoices.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No invoices found</p>
              <p className="text-sm text-gray-400">Create your first invoice to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-auraa-gold rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {invoice.invoice_number.slice(-4)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{invoice.customer_name}</p>
                        <p className="text-sm text-gray-500">
                          {formatDate(invoice.date)} • {invoice.invoice_number}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-auraa-gold">
                      {formatCurrency(invoice.total)}
                    </span>
                    <button
                      onClick={() => handleDownloadPDF(invoice)}
                      className="p-2 text-gray-400 hover:text-auraa-gold transition-colors"
                      title="Download PDF"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Today's Performance */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-auraa-gold" />
              Today's Performance
            </h2>
            <span className="text-sm text-gray-500">
              {formatDate(new Date())}
            </span>
          </div>

          {dailyInvoices.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No invoices today</p>
              <p className="text-sm text-gray-400">Start creating invoices to track your daily performance</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-auraa-light-gold rounded-lg">
                  <p className="text-2xl font-bold text-auraa-dark-gold">
                    {dailyInvoices.length}
                  </p>
                  <p className="text-sm text-gray-600">Invoices</p>
                </div>
                <div className="text-center p-4 bg-auraa-light-gold rounded-lg">
                  <p className="text-2xl font-bold text-auraa-dark-gold">
                    {formatCurrency(
                      dailyInvoices.reduce((sum, invoice) => sum + parseFloat(invoice.total), 0)
                    )}
                  </p>
                  <p className="text-sm text-gray-600">Revenue</p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-medium text-gray-800 mb-2">Today's Invoices:</h3>
                {dailyInvoices.slice(0, 3).map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-sm">{invoice.customer_name}</p>
                      <p className="text-xs text-gray-500">{invoice.invoice_number}</p>
                    </div>
                    <span className="font-semibold text-auraa-gold text-sm">
                      {formatCurrency(invoice.total)}
                    </span>
                  </div>
                ))}
                {dailyInvoices.length > 3 && (
                  <p className="text-sm text-gray-500 text-center">
                    +{dailyInvoices.length - 3} more invoices
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/"
              className="flex items-center p-4 bg-auraa-gold text-white rounded-lg hover:bg-auraa-dark-gold transition-colors"
            >
              <Scissors className="w-6 h-6 mr-3" />
              <div>
                <p className="font-medium">Create Invoice</p>
                <p className="text-sm opacity-90">Generate new invoice</p>
              </div>
            </a>
            
            <a
              href="/invoices/daily"
              className="flex items-center p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Calendar className="w-6 h-6 mr-3" />
              <div>
                <p className="font-medium">Daily View</p>
                <p className="text-sm opacity-90">View today's invoices</p>
              </div>
            </a>
            
            <a
              href="/services"
              className="flex items-center p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Users className="w-6 h-6 mr-3" />
              <div>
                <p className="font-medium">Manage Services</p>
                <p className="text-sm opacity-90">Add or edit services</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
