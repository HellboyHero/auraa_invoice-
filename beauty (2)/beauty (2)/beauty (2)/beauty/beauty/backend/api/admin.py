from django.contrib import admin
from .models import Service, Invoice


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'price', 'created_at']
    list_filter = ['created_at']
    search_fields = ['name']


@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = ['invoice_number', 'customer_name', 'total', 'date', 'created_at']
    list_filter = ['date', 'created_at']
    search_fields = ['invoice_number', 'customer_name', 'customer_mobile']
    readonly_fields = ['invoice_number', 'subtotal', 'gst', 'total', 'created_at', 'updated_at']
