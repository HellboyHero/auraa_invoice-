"""
URL configuration for salon_backend project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse
from django.views.decorators.http import require_http_methods

@require_http_methods(["GET"])
def api_root(request):
    """API root endpoint - provides API information with HTML page"""
    html_content = """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AURAA Salon - Invoice Generator API</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            .container {
                background: white;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                max-width: 800px;
                width: 100%;
                padding: 40px;
            }
            .header {
                text-align: center;
                margin-bottom: 40px;
                padding-bottom: 30px;
                border-bottom: 3px solid #764ba2;
            }
            .header h1 {
                color: #764ba2;
                font-size: 2.5em;
                margin-bottom: 10px;
                font-weight: bold;
            }
            .header p {
                color: #666;
                font-size: 1.1em;
            }
            .status {
                display: inline-block;
                background: #10b981;
                color: white;
                padding: 8px 20px;
                border-radius: 25px;
                font-size: 0.9em;
                margin-top: 15px;
                font-weight: 600;
            }
            .section {
                margin-bottom: 30px;
            }
            .section h2 {
                color: #764ba2;
                font-size: 1.5em;
                margin-bottom: 20px;
                padding-bottom: 10px;
                border-bottom: 2px solid #e5e7eb;
            }
            .endpoint-list {
                display: grid;
                gap: 15px;
            }
            .endpoint {
                background: #f8f9fa;
                border-left: 4px solid #764ba2;
                padding: 15px 20px;
                border-radius: 8px;
                transition: all 0.3s ease;
            }
            .endpoint:hover {
                background: #f0f0f0;
                transform: translateX(5px);
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }
            .endpoint-method {
                display: inline-block;
                background: #764ba2;
                color: white;
                padding: 4px 12px;
                border-radius: 4px;
                font-size: 0.85em;
                font-weight: 600;
                margin-right: 10px;
            }
            .endpoint-url {
                color: #2563eb;
                font-family: 'Courier New', monospace;
                font-size: 1.1em;
                font-weight: 600;
                text-decoration: none;
            }
            .endpoint-url:hover {
                text-decoration: underline;
            }
            .endpoint-desc {
                color: #666;
                margin-top: 8px;
                font-size: 0.9em;
            }
            .info-box {
                background: #fef3c7;
                border-left: 4px solid #f59e0b;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 30px;
            }
            .info-box strong {
                color: #92400e;
            }
            .footer {
                text-align: center;
                margin-top: 40px;
                padding-top: 30px;
                border-top: 2px solid #e5e7eb;
                color: #666;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>✨ AURAA Salon</h1>
                <p>Invoice Generator API</p>
                <span class="status">✓ Server Running</span>
            </div>
            
            <div class="info-box">
                <strong>📌 Information:</strong><br>
                Frontend Application: <a href="http://localhost:3000" target="_blank" style="color: #2563eb;">http://localhost:3000</a><br>
                API Version: 1.0.0<br>
                Status: Running and ready to serve requests
            </div>
            
            <div class="section">
                <h2>🛠️ API Endpoints</h2>
                <div class="endpoint-list">
                    <div class="endpoint">
                        <span class="endpoint-method">GET</span>
                        <a href="/api/services/" class="endpoint-url">/api/services/</a>
                        <div class="endpoint-desc">Get all salon services or create a new service</div>
                    </div>
                    <div class="endpoint">
                        <span class="endpoint-method">GET/POST</span>
                        <a href="/api/invoices/" class="endpoint-url">/api/invoices/</a>
                        <div class="endpoint-desc">List all invoices or create a new invoice</div>
                    </div>
                    <div class="endpoint">
                        <span class="endpoint-method">GET</span>
                        <a href="/api/invoices/daily/" class="endpoint-url">/api/invoices/daily/</a>
                        <div class="endpoint-desc">Get today's invoices with statistics</div>
                    </div>
                    <div class="endpoint">
                        <span class="endpoint-method">GET</span>
                        <a href="/api/invoices/monthly/" class="endpoint-url">/api/invoices/monthly/</a>
                        <div class="endpoint-desc">Get monthly invoices with statistics (requires ?month=X&year=YYYY)</div>
                    </div>
                    <div class="endpoint">
                        <span class="endpoint-method">GET</span>
                        <a href="/api/invoices/stats/" class="endpoint-url">/api/invoices/stats/</a>
                        <div class="endpoint-desc">Get overall invoice statistics and recent invoices</div>
                    </div>
                    <div class="endpoint">
                        <span class="endpoint-method">ADMIN</span>
                        <a href="/admin/" class="endpoint-url">/admin/</a>
                        <div class="endpoint-desc">Django admin panel for database management</div>
                    </div>
                </div>
            </div>
            
            <div class="footer">
                <p><strong>AURAA Salon Invoice Generator</strong></p>
                <p>Professional invoice management system for beauty salons</p>
                <p style="margin-top: 10px; font-size: 0.85em;">Backend API Server | Powered by Django REST Framework</p>
            </div>
        </div>
    </body>
    </html>
    """
    return HttpResponse(html_content, content_type='text/html')

urlpatterns = [
    path('', api_root, name='api-root'),
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
