import jsPDF from 'jspdf'

export const generateInvoicePDF = (invoice) => {
  const doc = new jsPDF()
  
  // Colors
  const primaryColor = '#4A148C'
  const secondaryColor = '#2E1065'
  const textColor = '#333333'
  const lightGray = '#F5F5F5'
  
  // Header
  doc.setFillColor(primaryColor)
  doc.rect(0, 0, 210, 40, 'F')
  
  // Salon Logo/Icon (using text as placeholder)
  doc.setFontSize(24)
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.text('✨ AURAA SALON', 20, 25)
  
  // Header details
  doc.setFontSize(10)
  doc.text('Premium Beauty Services', 20, 32)
  doc.text('GSTIN: 12ABCDE1234F1Z5', 20, 37)
  
  // Contact info (right aligned)
  doc.text('📞 +91 98765 43210', 150, 25)
  doc.text('📧 info@auraasalon.com', 150, 30)
  doc.text('📍 123 Beauty Street, Mumbai', 150, 35)
  
  // Invoice details
  doc.setFillColor(lightGray)
  doc.rect(0, 45, 210, 25, 'F')
  
  doc.setFontSize(16)
  doc.setTextColor(textColor)
  doc.setFont('helvetica', 'bold')
  doc.text('INVOICE', 20, 55)
  
  // Invoice number and date
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`Invoice No: ${invoice.invoice_number}`, 120, 50)
  doc.text(`Date: ${new Date(invoice.date).toLocaleDateString('en-IN')}`, 120, 55)
  doc.text(`GST: 18%`, 120, 60)
  
  // Customer details
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text('Bill To:', 20, 80)
  
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(invoice.customer_name, 20, 87)
  doc.text(invoice.customer_address, 20, 92)
  doc.text(`Age: ${invoice.customer_age}`, 20, 97)
  doc.text(`Mobile: ${invoice.customer_mobile}`, 20, 102)
  
  // Services table - manual drawing
  const services = invoice.services_list || []
  let currentY = 110
  
  // Table header
  doc.setFillColor(primaryColor)
  doc.rect(20, currentY, 170, 10, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'bold')
  doc.text('Service', 25, currentY + 7)
  doc.text('Price', 160, currentY + 7)
  
  currentY += 15
  
  // Table rows
  doc.setTextColor(textColor)
  doc.setFont('helvetica', 'normal')
  
  services.forEach(service => {
    doc.text(service.name, 25, currentY)
    doc.text(`₹${service.price.toFixed(2)}`, 160, currentY)
    currentY += 8
  })
  
  // Add spacing
  currentY += 5
  
  // Subtotal row
  doc.setFont('helvetica', 'bold')
  doc.text('Subtotal:', 25, currentY)
  doc.text(`₹${invoice.subtotal.toFixed(2)}`, 160, currentY)
  currentY += 8
  
  // GST row with dynamic percentage
  const gstPercentage = invoice.gst_percentage || 18
  doc.text(`GST (${gstPercentage}%):`, 25, currentY)
  doc.text(`₹${invoice.gst.toFixed(2)}`, 160, currentY)
  currentY += 8
  
  // Total row
  doc.setFillColor(secondaryColor)
  doc.rect(20, currentY - 2, 170, 12, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(12)
  doc.text('TOTAL:', 25, currentY + 5)
  doc.text(`₹${invoice.total.toFixed(2)}`, 160, currentY + 5)
  
  // Footer
  const pageHeight = doc.internal.pageSize.height
  doc.setFillColor(primaryColor)
  doc.rect(0, pageHeight - 30, 210, 30, 'F')
  
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text('Thank you for choosing Auraa Salon!', 20, pageHeight - 20)
  doc.text('Visit us again for premium beauty services', 20, pageHeight - 15)
  doc.text('Terms: Payment due within 7 days', 20, pageHeight - 10)
  
  // Save the PDF
  doc.save(`Auraa_Salon_Invoice_${invoice.invoice_number}.pdf`)
}

export const generateInvoiceHTML = (invoice) => {
  const services = invoice.services_list || []
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Auraa Salon Invoice</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 20px;
          background: #FEFEFE;
        }
        .header {
          background: linear-gradient(135deg, #D4AF37, #B8860B);
          color: white;
          padding: 20px;
          border-radius: 10px 10px 0 0;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: bold;
        }
        .header p {
          margin: 5px 0 0 0;
          font-size: 14px;
        }
        .invoice-details {
          background: #F5F5F5;
          padding: 15px;
          border-left: 4px solid #D4AF37;
        }
        .customer-details {
          background: white;
          padding: 20px;
          border: 1px solid #E5E5E5;
        }
        .services-table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .services-table th {
          background: #D4AF37;
          color: white;
          padding: 15px;
          text-align: left;
          font-weight: bold;
        }
        .services-table td {
          padding: 12px 15px;
          border-bottom: 1px solid #E5E5E5;
        }
        .services-table tr:last-child td {
          border-bottom: none;
        }
        .total-row {
          background: #B8860B !important;
          color: white !important;
          font-weight: bold;
          font-size: 16px;
        }
        .footer {
          background: #D4AF37;
          color: white;
          padding: 20px;
          text-align: center;
          border-radius: 0 0 10px 10px;
          margin-top: 20px;
        }
        .amount {
          text-align: right;
        }
        .highlight {
          background: #F4E4BC;
          padding: 2px 6px;
          border-radius: 4px;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>✨ AURAA SALON</h1>
        <p>Premium Beauty Services</p>
        <p>GSTIN: 12ABCDE1234F1Z5 | 📞 +91 98765 43210</p>
      </div>
      
      <div class="invoice-details">
        <h2>INVOICE</h2>
        <p><strong>Invoice No:</strong> <span class="highlight">${invoice.invoice_number}</span></p>
        <p><strong>Date:</strong> ${new Date(invoice.date).toLocaleDateString('en-IN')}</p>
        <p><strong>GST Rate:</strong> 18%</p>
      </div>
      
      <div class="customer-details">
        <h3>Bill To:</h3>
        <p><strong>${invoice.customer_name}</strong></p>
        <p>${invoice.customer_address}</p>
        <p>Age: ${invoice.customer_age} | Mobile: ${invoice.customer_mobile}</p>
      </div>
      
      <table class="services-table">
        <thead>
          <tr>
            <th>Service</th>
            <th class="amount">Price</th>
          </tr>
        </thead>
        <tbody>
          ${services.map(service => `
            <tr>
              <td>${service.name}</td>
              <td class="amount">₹${service.price.toFixed(2)}</td>
            </tr>
          `).join('')}
          <tr>
            <td><strong>Subtotal</strong></td>
            <td class="amount"><strong>₹${invoice.subtotal.toFixed(2)}</strong></td>
          </tr>
          <tr>
            <td><strong>GST (18%)</strong></td>
            <td class="amount"><strong>₹${invoice.gst.toFixed(2)}</strong></td>
          </tr>
          <tr class="total-row">
            <td>TOTAL</td>
            <td class="amount">₹${invoice.total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      
      <div class="footer">
        <p><strong>Thank you for choosing Auraa Salon!</strong></p>
        <p>Visit us again for premium beauty services</p>
        <p>Terms: Payment due within 7 days</p>
      </div>
    </body>
    </html>
  `
}
