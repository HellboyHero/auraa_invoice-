from django.urls import path
from . import views

urlpatterns = [
    # Service endpoints
    path('services/', views.ServiceListCreateView.as_view(), name='service-list-create'),
    path('services/<int:pk>/', views.ServiceRetrieveUpdateDestroyView.as_view(), name='service-detail'),
    
    # Invoice endpoints
    path('invoices/', views.InvoiceListCreateView.as_view(), name='invoice-list-create'),
    path('invoices/<int:pk>/', views.InvoiceRetrieveUpdateDestroyView.as_view(), name='invoice-detail'),
    path('invoices/daily/', views.daily_invoices, name='daily-invoices'),
    path('invoices/monthly/', views.monthly_invoices, name='monthly-invoices'),
    path('invoices/stats/', views.invoice_stats, name='invoice-stats'),
    path('invoices/<int:invoice_id>/pdf/', views.generate_pdf, name='generate-pdf'),
]
