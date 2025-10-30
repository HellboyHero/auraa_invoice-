import React, { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'
import { generateInvoicePDF } from '../utils/pdfGenerator'
import { 
  Calendar, 
  FileText, 
  Download, 
  Trash2, 
  Eye,
  DollarSign,
  TrendingUp,
  RefreshCw
} from 'lucide-react'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const DailyInvoices = () => {
  const { 
    loadDailyInvoices, 
    deleteInvoice, 
    dailyInvoices, 
    stats, 
    loading 
  } = useApp()
  
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [invoiceToDelete, setInvoiceToDelete] = useState(null)

  useEffect(() => {
    loadDailyInvoices()
  }, [])

  const handleDownloadPDF = async (invoice) => {
    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
      const pdfUrl = `${apiBaseUrl}/api/invoices/${invoice.id}/pdf/`
      window.open(pdfUrl, '_blank', 'noopener,noreferrer')
      toast.success('Downloading PDF...')
    } catch (error) {
      console.error('Error opening PDF:', error)
      toast.error('Failed to download PDF. Please try again.')
    }
  }

  const handleDeleteClick = (invoice) => {
    setInvoiceToDelete(invoice)
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = async () => {
    if (invoiceToDelete) {
      try {
        await deleteInvoice(invoiceToDelete.id)
        setShowDeleteModal(false)
        setInvoiceToDelete(null)
        // Refresh the daily invoices
        loadDailyInvoices()
      } catch (error) {
        console.error('Error deleting invoice:', error)
      }
    }
  }

  const handleRefresh = () => {
    loadDailyInvoices()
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

  const formatTime = (dateString) => {
    return format(new Date(dateString), 'HH:mm')
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-elegant font-bold text-auraa-gold mb-2">
              Daily Invoices
            </h1>
            <p className="text-gray-600">
              View and manage today's invoices - {formatDate(new Date())}
            </p>
          </div>
          <button
            onClick={handleRefresh}
            className="btn-secondary flex items-center"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Daily Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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
              <p className="text-auraa-light-gold text-sm font-medium">Subtotal</p>
              <p className="text-2xl font-bold">
                {formatCurrency(stats.total_subtotal || 0)}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-auraa-light-gold" />
          </div>
        </div>
      </div>

      {/* Invoices List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-auraa-gold" />
            Today's Invoices ({dailyInvoices.length})
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-auraa-gold mx-auto"></div>
            <p className="text-gray-500 mt-2">Loading invoices...</p>
          </div>
        ) : dailyInvoices.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">No invoices today</h3>
            <p className="text-gray-400 mb-6">Start creating invoices to see them here</p>
            <a
              href="/"
              className="btn-primary"
            >
              Create First Invoice
            </a>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Invoice #</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Time</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Services</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-700">Total</th>
                  <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {dailyInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-auraa-gold rounded-full flex items-center justify-center mr-3">
                          <span className="text-white font-bold text-xs">
                            {invoice.invoice_number.slice(-4)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{invoice.invoice_number}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-gray-800">{invoice.customer_name}</p>
                        <p className="text-sm text-gray-500">{invoice.customer_mobile}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-gray-600">{formatTime(invoice.created_at)}</p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1">
                        {invoice.services_list?.slice(0, 2).map((service, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-auraa-light-gold text-auraa-dark-gold text-xs rounded-full"
                          >
                            {service.name}
                          </span>
                        ))}
                        {invoice.services_list?.length > 2 && (
                          <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
                            +{invoice.services_list.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <p className="font-semibold text-auraa-gold">
                        {formatCurrency(invoice.total)}
                      </p>
                      <p className="text-xs text-gray-500">
                        GST: {formatCurrency(invoice.gst)}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => setSelectedInvoice(invoice)}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownloadPDF(invoice)}
                          className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                          title="Download PDF"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(invoice)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete Invoice"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Invoice Details Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  Invoice Details
                </h3>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Invoice Number</label>
                    <p className="text-gray-900">{selectedInvoice.invoice_number}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <p className="text-gray-900">{formatDate(selectedInvoice.date)}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Customer Details</label>
                  <div className="mt-1 p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">{selectedInvoice.customer_name}</p>
                    <p className="text-sm text-gray-600">{selectedInvoice.customer_address}</p>
                    <p className="text-sm text-gray-600">Age: {selectedInvoice.customer_age} | Mobile: {selectedInvoice.customer_mobile}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Services</label>
                  <div className="mt-1 space-y-2">
                    {selectedInvoice.services_list?.map((service, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-auraa-light-gold rounded-lg">
                        <span className="font-medium">{service.name}</span>
                        <span className="font-semibold text-auraa-dark-gold">
                          {formatCurrency(service.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>{formatCurrency(selectedInvoice.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (18%):</span>
                      <span>{formatCurrency(selectedInvoice.gst)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t pt-2">
                      <span>Total:</span>
                      <span className="text-auraa-gold">{formatCurrency(selectedInvoice.total)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="btn-secondary"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleDownloadPDF(selectedInvoice)
                    setSelectedInvoice(null)
                  }}
                  className="btn-primary"
                >
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-4">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Delete Invoice</h3>
              </div>
              
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete invoice <strong>{invoiceToDelete?.invoice_number}</strong>? 
                This action cannot be undone.
              </p>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  className="btn-danger"
                >
                  Delete Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DailyInvoices
