import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useApp } from '../context/AppContext'
import InvoicePreviewModal from '../components/InvoicePreviewModal'
import { Scissors, User, MapPin, Calendar, Phone, Plus, Trash2, Search } from 'lucide-react'
import toast from 'react-hot-toast'

const CreateInvoice = () => {
  const { services, createInvoice, loading } = useApp()
  const [selectedServices, setSelectedServices] = useState([])
  const [subtotal, setSubtotal] = useState(0)
  const [gstPercentage, setGstPercentage] = useState(18)  // User can edit GST
  const [gst, setGst] = useState(0)
  const [total, setTotal] = useState(0)
  const [showPreview, setShowPreview] = useState(false)
  const [createdInvoice, setCreatedInvoice] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Debug: Log services when they change
  useEffect(() => {
    console.log('Services loaded:', services.length, services)
  }, [services])

  // Debug: Log selected services when they change
  useEffect(() => {
    console.log('Selected services changed:', selectedServices)
  }, [selectedServices])

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  // Calculate totals when selected services or GST percentage changes
  useEffect(() => {
    const newSubtotal = selectedServices.reduce((sum, service) => {
      const price = typeof service.price === 'string' ? parseFloat(service.price) : service.price
      const quantity = service.quantity || 1
      return sum + (price * quantity)
    }, 0)
    const newGst = newSubtotal * (gstPercentage / 100)
    const newTotal = newSubtotal + newGst
    
    setSubtotal(newSubtotal)
    setGst(newGst)
    setTotal(newTotal)
  }, [selectedServices, gstPercentage])

  const addService = (service) => {
    console.log('Adding service:', service)
    console.log('Current selected services:', selectedServices)
    const newSelectedServices = [...selectedServices, service]
    console.log('New selected services:', newSelectedServices)
    setSelectedServices(newSelectedServices)
    toast.success(`Added ${service.name} to invoice`)
  }

  const removeService = (index) => {
    setSelectedServices(selectedServices.filter((_, i) => i !== index))
  }

  // Filter services based on search query (by name or price)
  const filteredServices = services.filter(service => {
    if (!searchQuery.trim()) {
      return true
    }
    
    const query = searchQuery.toLowerCase().trim()
    const serviceName = service.name.toLowerCase()
    const servicePrice = parseFloat(service.price) || 0
    const queryAsNumber = parseFloat(query)
    
    // Search by name (case-insensitive)
    if (serviceName.includes(query)) {
      return true
    }
    
    // Search by price (exact match or partial match)
    if (!isNaN(queryAsNumber)) {
      const priceString = servicePrice.toString()
      if (priceString.includes(query) || servicePrice === queryAsNumber) {
        return true
      }
    }
    
    return false
  })

  const onSubmit = async (data) => {
    if (selectedServices.length === 0) {
      toast.error('Please select at least one service')
      return
    }

    try {
      // Add quantity=1 if not present for each service
      const servicesWithQuantity = selectedServices.map(service => ({
        ...service,
        quantity: service.quantity || 1
      }))

      const invoiceData = {
        ...data,
        selected_services: servicesWithQuantity,
        subtotal: subtotal,
        gst: gst,
        total: total,
        gst_percentage: gstPercentage,
        customer_gender: data.customer_gender || 'Male',
        customer_email: data.customer_email || '',
        payment_method: data.payment_method || 'Cash'
      }

      // Clean optional fields: drop empty strings and coerce age to number
      const cleanedInvoiceData = { ...invoiceData }
      ;['customer_email','customer_address','customer_mobile'].forEach((key) => {
        if (!cleanedInvoiceData[key]) {
          delete cleanedInvoiceData[key]
        }
      })
      if (
        cleanedInvoiceData.customer_age === '' ||
        cleanedInvoiceData.customer_age === undefined ||
        cleanedInvoiceData.customer_age === null
      ) {
        delete cleanedInvoiceData.customer_age
      } else {
        cleanedInvoiceData.customer_age = Number(cleanedInvoiceData.customer_age)
      }

      const invoice = await createInvoice(cleanedInvoiceData)
      
      // Ensure invoice has services_list populated
      console.log('Created invoice:', invoice)
      if (invoice && !invoice.services_list && invoice.selected_services) {
        invoice.services_list = invoice.selected_services
      }
      
      // Show invoice preview
      setCreatedInvoice(invoice)
      setShowPreview(true)
      
      toast.success('Invoice created successfully! Review and print.')
    } catch (error) {
      console.error('Error creating invoice:', error)
      const errorMessage = error.response?.data || error.message || 'Unknown error'
      console.error('Full error details:', errorMessage)
      toast.error(`Failed to create invoice: ${JSON.stringify(errorMessage)}`)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-elegant font-bold text-auraa-purple mb-2">
          Create New Invoice
        </h1>
        <p className="text-gray-600">
          Generate professional invoices for Auraa Salon customers
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Customer Details Form */}
        <div className="card">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
              <User className="w-5 h-5 mr-2 text-auraa-purple" />
              Customer Details
            </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Customer Name *
              </label>
              <input
                type="text"
                {...register('customer_name', { required: 'Customer name is required' })}
                className="input-field"
                placeholder="Enter customer name"
              />
              {errors.customer_name && (
                <p className="text-red-500 text-sm mt-1">{errors.customer_name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <textarea
                {...register('customer_address')}
                className="input-field"
                rows="3"
                placeholder="Enter customer address"
              />
              {errors.customer_address && (
                <p className="text-red-500 text-sm mt-1">{errors.customer_address.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                {...register('customer_email')}
                className="input-field"
                placeholder="customer@example.com"
              />
              {errors.customer_email && (
                <p className="text-red-500 text-sm mt-1">{errors.customer_email.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  {...register('customer_age', {
                    validate: (v) =>
                      v === undefined || v === null || v === '' || Number(v) >= 1 || 'Age must be at least 1'
                  })}
                  className="input-field"
                  placeholder="Age"
                />
                {errors.customer_age && (
                  <p className="text-red-500 text-sm mt-1">{errors.customer_age.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  {...register('customer_mobile', {
                    validate: (v) =>
                      !v || /^[0-9]{10}$/.test(v) || 'Please enter a valid 10-digit mobile number'
                  })}
                  className="input-field"
                  placeholder="9876543210"
                />
                {errors.customer_mobile && (
                  <p className="text-red-500 text-sm mt-1">{errors.customer_mobile.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender *
              </label>
              <select
                {...register('customer_gender', { required: 'Gender is required' })}
                className="input-field"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.customer_gender && (
                <p className="text-red-500 text-sm mt-1">{errors.customer_gender.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment Method *
              </label>
              <select
                {...register('payment_method', { required: 'Payment method is required' })}
                className="input-field"
              >
                <option value="">Select Payment Method</option>
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
              </select>
              {errors.payment_method && (
                <p className="text-red-500 text-sm mt-1">{errors.payment_method.message}</p>
              )}
            </div>
          </form>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              {...register('date')}
              className="input-field"
              defaultValue={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        {/* Services Selection */}
        <div className="space-y-6">
          {/* Available Services */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Scissors className="w-5 h-5 mr-2 text-auraa-purple" />
              Available Services
            </h2>
            
            {/* Search Bar */}
            <div className="mb-4 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by service name or cost..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-auraa-purple focus:border-transparent outline-none"
              />
            </div>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {loading ? (
                <div className="text-center py-8 text-gray-500">
                  <p>Loading services...</p>
                </div>
              ) : services.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No services available. Checking backend...</p>
                  <p className="text-xs mt-2">Make sure backend is running on http://localhost:8000</p>
                </div>
              ) : filteredServices.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No services found matching "{searchQuery}"</p>
                  <p className="text-xs mt-2">Try a different search term</p>
                </div>
              ) : (
                filteredServices.map((service) => (
                  <div
                    key={service.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{service.name}</p>
                      <p className="text-sm text-auraa-purple font-semibold">₹{service.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        console.log('Button clicked for service:', service.name)
                        addService({ ...service, quantity: 1 })
                      }}
                      className="bg-auraa-purple hover:bg-auraa-dark-purple text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg text-sm"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Selected Services */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Selected Services ({selectedServices.length})
            </h2>
            
            {/* Debug button */}
            <button 
              type="button"
              onClick={() => {
                console.log('Debug: Current selected services:', selectedServices)
                toast.info(`Selected services count: ${selectedServices.length}`)
              }}
              className="mb-4 px-3 py-1 bg-blue-500 text-white rounded text-sm"
            >
              Debug: Check Selected Services
            </button>
            
            {selectedServices.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No services selected. Choose from available services above.
              </p>
            ) : (
              <div className="space-y-2">
                {selectedServices.map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-purple-100 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{service.name}</p>
                      <p className="text-sm text-auraa-purple font-semibold">₹{service.price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeService(index)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Invoice Summary */}
          <div className="card bg-gradient-to-r from-auraa-purple to-auraa-dark-purple text-white">
            <h2 className="text-xl font-semibold mb-4">Invoice Summary</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex items-center justify-between border-t border-white pt-2">
                <div className="flex items-center space-x-2">
                  <span>GST:</span>
                  <input
                    type="number"
                    value={gstPercentage}
                    onChange={(e) => setGstPercentage(parseFloat(e.target.value) || 0)}
                    className="w-16 px-2 py-1 text-purple-900 rounded text-center font-semibold"
                    min="0"
                    max="100"
                    step="0.1"
                  />
                  <span>%</span>
                </div>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-lg font-bold border-t border-white pt-2">
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit(onSubmit)}
            disabled={loading || selectedServices.length === 0}
            className="w-full btn-primary text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Invoice...' : 'Create Invoice & Preview'}
          </button>
        </div>
      </div>

      {/* Invoice Preview Modal */}
      <InvoicePreviewModal
        invoice={createdInvoice}
        isOpen={showPreview}
        onClose={() => {
          setShowPreview(false)
          reset()
          setSelectedServices([])
        }}
        onPrint={async () => {
          if (createdInvoice) {
            try {
              const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
              const pdfUrl = `${apiBaseUrl}/api/invoices/${createdInvoice.id}/pdf/`
              // Let the browser handle the download from the API (Content-Disposition: attachment)
              window.open(pdfUrl, '_blank', 'noopener,noreferrer')
              toast.success('Downloading PDF...')
            } catch (error) {
              console.error('Error opening PDF:', error)
              toast.error('Failed to download PDF. Please try again.')
            }
          }
        }}
      />
    </div>
  )
}

export default CreateInvoice
