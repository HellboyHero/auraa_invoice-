# ✨ Auraa Salon Invoice Generator

A complete full-stack invoice generation system for beauty salons, built with React + Django + SQLite3. Features professional PDF generation, GST compliance, and comprehensive invoice management.

## 🚀 Quick Start (Zero Setup Required)

### Option 1: One-Click Start (Recommended)
```bash
python start_auraa_salon.py
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd backend
python start_backend.py

# Terminal 2 - Frontend  
cd frontend
python start_frontend.py
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/
- **Admin Panel**: http://localhost:8000/admin/

## 💇 Features

### 🧾 Invoice Management
- **Create Professional Invoices** with customer details
- **GST Calculation** (18% Indian standard)
- **PDF Export** with Auraa Salon branding
- **Auto-generated Invoice Numbers** (AUR + Date + Sequence)
- **Real-time Total Calculation**

### 📊 Dashboard & Analytics
- **Daily Invoice View** with statistics
- **Monthly Invoice View** with performance charts
- **Revenue Tracking** and GST collection
- **Quick Actions** for common tasks

### ⚙️ Service Management
- **Add/Edit/Delete Services** with pricing
- **Service Categories** and descriptions
- **Price Management** with currency formatting
- **Service Statistics** and analytics

### 🎨 Premium UI/UX
- **Elegant Gold-White Theme** (Auraa Salon branding)
- **Responsive Design** for all devices
- **Modern Components** with smooth animations
- **Intuitive Navigation** with sidebar menu

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **TailwindCSS** for styling
- **React Router** for navigation
- **React Hook Form** for form handling
- **Axios** for API calls
- **jsPDF** for PDF generation
- **Lucide React** for icons

### Backend
- **Django 4.2** with REST Framework
- **SQLite3** database
- **CORS** enabled for frontend integration
- **Auto-migrations** and data seeding

## 📁 Project Structure

```
auraa_salon_invoice/
├── backend/
│   ├── manage.py
│   ├── salon_backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── api/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── requirements.txt
│   ├── seed_data.py
│   └── start_backend.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   ├── tailwind.config.js
│   └── start_frontend.py
├── start_auraa_salon.py
└── README.md
```

## 🎯 Core Features Explained

### Invoice Generation
1. **Customer Details**: Name, address, age, mobile number
2. **Service Selection**: Multi-select from available services
3. **Automatic Calculations**: Subtotal, GST (18%), Total
4. **PDF Export**: Professional branded invoice with logo
5. **Database Storage**: All invoices stored in SQLite3

### GST Compliance
- **18% GST** calculation (Indian standard)
- **GSTIN** placeholder in invoices
- **Separate GST** and subtotal display
- **GST Collection** tracking in analytics

### PDF Features
- **Auraa Salon Branding** with logo
- **Professional Layout** with proper formatting
- **Customer Details** and service breakdown
- **GST Breakdown** and total calculation
- **Downloadable** and printable format

## 🔧 API Endpoints

### Services
- `GET /api/services/` - List all services
- `POST /api/services/` - Create new service
- `PUT /api/services/{id}/` - Update service
- `DELETE /api/services/{id}/` - Delete service

### Invoices
- `GET /api/invoices/` - List all invoices
- `POST /api/invoices/` - Create new invoice
- `GET /api/invoices/daily/` - Get today's invoices
- `GET /api/invoices/monthly/` - Get monthly invoices
- `DELETE /api/invoices/{id}/` - Delete invoice

## 📱 Pages & Navigation

- **/** - Create Invoice (Home)
- **/dashboard** - Analytics Dashboard
- **/invoices/daily** - Daily Invoice Management
- **/invoices/monthly** - Monthly Invoice Management
- **/services** - Service Management

## 🎨 Branding & Theme

### Auraa Salon Brand Colors
- **Primary Gold**: #D4AF37
- **Dark Gold**: #B8860B
- **Light Gold**: #F4E4BC
- **Cream Background**: #FEFEFE

### Typography
- **Elegant**: Playfair Display (Headings)
- **Modern**: Inter (Body text)

## 🗄️ Database Schema

### Service Model
- `id` - Primary key
- `name` - Service name
- `price` - Service price
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Invoice Model
- `id` - Primary key
- `invoice_number` - Auto-generated invoice number
- `customer_name` - Customer name
- `customer_address` - Customer address
- `customer_age` - Customer age
- `customer_mobile` - Mobile number
- `date` - Invoice date
- `selected_services` - JSON array of services
- `subtotal` - Calculated subtotal
- `gst` - Calculated GST (18%)
- `total` - Final total
- `created_at` - Creation timestamp

## 🚀 Deployment

### Development
The application runs in development mode with hot reloading enabled.

### Production
For production deployment:

1. **Backend**: Use Gunicorn + Nginx
2. **Frontend**: Build with `npm run build`
3. **Database**: Consider PostgreSQL for production
4. **Static Files**: Configure proper static file serving

## 🔒 Security Features

- **CORS** properly configured
- **Input Validation** on all forms
- **SQL Injection** protection via Django ORM
- **XSS Protection** with React's built-in escaping

## 📈 Performance Features

- **Lazy Loading** for large invoice lists
- **Optimized Queries** with Django ORM
- **Efficient State Management** with Context API
- **Responsive Images** and components

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Backend: Change port in `start_backend.py`
   - Frontend: Change port in `vite.config.js`

2. **Database Issues**
   - Delete `db.sqlite3` and restart
   - Run migrations manually: `python manage.py migrate`

3. **Node Modules Issues**
   - Delete `node_modules` and run `npm install`

4. **CORS Issues**
   - Check `CORS_ALLOWED_ORIGINS` in Django settings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎉 Acknowledgments

- **Auraa Salon** for the beautiful branding inspiration
- **React** and **Django** communities for excellent documentation
- **TailwindCSS** for the utility-first CSS framework

---

**Made with ❤️ for Auraa Salon**

*Professional invoice generation made simple and elegant.*
