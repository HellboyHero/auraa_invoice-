import React, { useState } from 'react'
import { X } from 'lucide-react'

const InvoicePreviewModal = ({ invoice, isOpen, onClose, onPrint }) => {
  const [isEditable, setIsEditable] = useState(false)
  const [editedData, setEditedData] = useState({
    customer_name: invoice?.customer_name || '',
    customer_mobile: invoice?.customer_mobile || '',
    customer_email: invoice?.customer_email || '',
    customer_address: invoice?.customer_address || '',
    payment_method: invoice?.payment_method || 'Cash',
    gst_percentage: invoice?.gst_percentage || 18,
  })

  if (!isOpen || !invoice) {
    console.log('Modal not showing - isOpen:', isOpen, 'invoice:', invoice)
    return null
  }

  // Debug logging
  console.log('InvoicePreviewModal - invoice data:', {
    hasInvoice: !!invoice,
    hasServicesList: !!invoice.services_list,
    hasSelectedServices: !!invoice.selected_services,
    servicesListLength: invoice.services_list?.length,
    selectedServicesLength: invoice.selected_services?.length,
    invoiceKeys: Object.keys(invoice || {})
  })

  // Ensure services_list exists, fallback to selected_services
  const servicesList = invoice.services_list || invoice.selected_services || []
  
  // Ensure totals are numbers
  const subtotal = typeof invoice.subtotal === 'number' ? invoice.subtotal : parseFloat(invoice.subtotal) || 0
  const gst = typeof invoice.gst === 'number' ? invoice.gst : parseFloat(invoice.gst) || 0
  const total = typeof invoice.total === 'number' ? invoice.total : parseFloat(invoice.total) || 0
  const gstPercentage = invoice.gst_percentage || 18
  
  console.log('Processed invoice data:', {
    servicesListLength: servicesList.length,
    subtotal,
    gst,
    total,
    gstPercentage
  })

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[95vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Review Invoice</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Invoice Preview */}
        <div className="overflow-y-auto max-h-[calc(95vh-140px)] p-6">
          {/* AURAA Header */}
          <div className="bg-gradient-to-r from-purple-900 to-purple-700 text-white p-6 mb-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="text-4xl font-bold">AURAA</div>
              </div>
              <div className="text-sm uppercase tracking-wide opacity-90">THE UNISEX SALOON</div>
              <div className="text-xs uppercase tracking-wide mt-2">HAIR | BEAUTY | PROFESSIONAL MAKEUP</div>
            </div>
          </div>

          {/* Invoice Title */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">INVOICE</h1>
          </div>

          {/* Invoice Number and Date */}
          <div className="flex justify-between items-center mb-6">
            <div className="text-sm font-semibold">NO. {invoice.invoice_number}</div>
            <div className="text-sm">Date: {invoice.date ? new Date(invoice.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
          </div>

          {/* Billed To and From */}
          <div className="grid grid-cols-2 gap-8 mb-6">
            {/* Billed To */}
            <div>
              <p className="font-semibold mb-2">Billed to:</p>
              <div className="text-sm space-y-1">
                <div>
                  <span className="font-medium">SName: </span>
                  {isEditable ? (
                    <input
                      type="text"
                      value={editedData.customer_name}
                      onChange={(e) => setEditedData({...editedData, customer_name: e.target.value})}
                      className="border border-gray-300 px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span>{invoice.customer_name}</span>
                  )}
                </div>
                <div>
                  <span className="font-medium">Gender: </span>
                  <span>{invoice.customer_gender || 'Male'}</span>
                </div>
                <div>
                  <span className="font-medium">mobile no: </span>
                  {isEditable ? (
                    <input
                      type="text"
                      value={editedData.customer_mobile}
                      onChange={(e) => setEditedData({...editedData, customer_mobile: e.target.value})}
                      className="border border-gray-300 px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span>{invoice.customer_mobile}</span>
                  )}
                </div>
                <div>
                  <span className="font-medium">Address: </span>
                  {isEditable ? (
                    <textarea
                      value={editedData.customer_address}
                      onChange={(e) => setEditedData({...editedData, customer_address: e.target.value})}
                      className="border border-gray-300 px-2 py-1 rounded w-full"
                      rows="2"
                    />
                  ) : (
                    <span>{invoice.customer_address}</span>
                  )}
                </div>
                <div>
                  <span className="font-medium">email: </span>
                  {isEditable ? (
                    <input
                      type="email"
                      value={editedData.customer_email}
                      onChange={(e) => setEditedData({...editedData, customer_email: e.target.value})}
                      className="border border-gray-300 px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <span>{invoice.customer_email || 'N/A'}</span>
                  )}
                </div>
              </div>
            </div>

            {/* From */}
            <div className="text-right">
              <p className="font-semibold mb-2">From:</p>
              <div className="text-sm">
                <p>1st Floor, Padmavathi Nilayam,</p>
                <p>Near Raghuram steels, Inner</p>
                <p>Ring Road,</p>
                <p>Vijayawada - 520 004.</p>
              </div>
            </div>
          </div>

          {/* Services Table */}
          <div className="mb-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border border-gray-300 p-2 text-left">S.No</th>
                  <th className="border border-gray-300 p-2 text-left">Services</th>
                  <th className="border border-gray-300 p-2 text-center">Quantity</th>
                  <th className="border border-gray-300 p-2 text-center">Price</th>
                  <th className="border border-gray-300 p-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {servicesList.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="border border-gray-300 p-4 text-center text-gray-500">
                      No services found. Please check invoice data.
                    </td>
                  </tr>
                ) : (
                  servicesList.map((service, index) => {
                    const quantity = service.quantity || 1
                    const price = typeof service.price === 'string' ? parseFloat(service.price) : (service.price || 0)
                    const amount = price * quantity
                    return (
                      <tr key={index} className="border border-gray-300">
                        <td className="border border-gray-300 p-2">{index + 1}</td>
                        <td className="border border-gray-300 p-2">{service.name || 'Unknown Service'}</td>
                        <td className="border border-gray-300 p-2 text-center">{quantity}</td>
                        <td className="border border-gray-300 p-2 text-center">₹{price.toFixed(2)}</td>
                        <td className="border border-gray-300 p-2 text-right">₹{amount.toFixed(2)}</td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Totals with GST */}
          <div className="flex justify-end mb-4">
            <div className="text-right space-y-2 min-w-[200px]">
              <div className="flex justify-between">
                <span className="font-medium">Subtotal:</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                {isEditable ? (
                  <>
                    <span className="font-medium">GST:</span>
                    <div className="flex items-center space-x-1">
                      <input
                        type="number"
                        value={editedData.gst_percentage}
                        onChange={(e) => setEditedData({...editedData, gst_percentage: e.target.value})}
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                        min="0"
                        max="100"
                      />
                      <span>%</span>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="font-medium">GST ({gstPercentage}%):</span>
                    <span>₹{gst.toFixed(2)}</span>
                  </>
                )}
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-gray-400 pt-2">
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Method and Note */}
          <div className="text-sm mb-4">
            <div>
              <span className="font-medium">Payment method: </span>
              {isEditable ? (
                <select
                  value={editedData.payment_method}
                  onChange={(e) => setEditedData({...editedData, payment_method: e.target.value})}
                  className="border border-gray-300 px-2 py-1 rounded"
                >
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                </select>
              ) : (
                <span>{invoice.payment_method || 'Cash'}</span>
              )}
            </div>
            <p className="mt-2">Note: Thank you for choosing us!</p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-between items-center p-4 border-t bg-gray-50">
          <div>
            {!isEditable && (
              <button
                onClick={() => setIsEditable(true)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
              >
                Edit Details
              </button>
            )}
            {isEditable && (
              <button
                onClick={() => {
                  setIsEditable(false)
                  // Here you could save the edited data back to the invoice
                }}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
              >
                Save Changes
              </button>
            )}
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={onPrint}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium"
            >
              Print Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InvoicePreviewModal

