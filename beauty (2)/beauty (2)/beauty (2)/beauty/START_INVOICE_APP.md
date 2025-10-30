# How to Run AURAA Invoice Application

## Your application is complete with all features:
✅ Backend API working
✅ PDF generation matching your design
✅ Email field in customer details
✅ Editable GST percentage
✅ Invoice preview modal
✅ All 50+ services loaded

## To Start the Application:

### Option 1: Using PowerShell (Recommended)

**Step 1: Start Backend**
1. Open PowerShell
2. Run these commands:
```powershell
cd C:\Users\rk384\Desktop\beauty\beauty\backend
.\venv\Scripts\activate
python manage.py runserver 0.0.0.0:8000
```
Wait until you see: "Development server is running at http://0.0.0.0:8000/"

**Step 2: Start Frontend (New PowerShell Window)**
1. Open a NEW PowerShell window
2. Run these commands:
```powershell
cd C:\Users\rk384\Desktop\beauty\beauty\frontend
npm run dev
```
Wait until you see: "Local: http://localhost:3000"

**Step 3: Open in Browser**
1. Open http://localhost:3000 in your browser
2. The application will load

### Option 2: Using the Batch File

Simply double-click `START_SERVERS.bat` in the `beauty` folder.

## Troubleshooting

If you see "This site can't be reached":
1. Make sure both PowerShell windows are running
2. Wait 30-45 seconds for the frontend to compile
3. Look for the "Local: http://localhost:3000" message
4. Then refresh the browser

## Features Ready to Use:
1. Create invoice with customer details
2. Add services (50+ available)
3. Edit GST percentage before creating
4. Preview invoice before PDF
5. Download professional PDF invoice

## The application is fully functional!

