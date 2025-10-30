from django.db import models
from django.utils import timezone
import json


class Service(models.Model):
    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} - ₹{self.price}"

    class Meta:
        ordering = ['name']


class Invoice(models.Model):
    PAYMENT_METHODS = [
        ('Cash', 'Cash'),
        ('UPI', 'UPI'),
        ('Card', 'Card'),
    ]
    
    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]
    
    invoice_number = models.CharField(max_length=50, unique=True)
    customer_name = models.CharField(max_length=200)
    customer_gender = models.CharField(max_length=10, choices=GENDER_CHOICES, default='Male')
    customer_address = models.TextField(blank=True, default='')
    customer_age = models.PositiveIntegerField(null=True, blank=True)
    customer_mobile = models.CharField(max_length=15, blank=True, default='')
    customer_email = models.CharField(max_length=200, blank=True, default='')
    date = models.DateField(default=timezone.now)
    selected_services = models.JSONField()  # Store as JSON array
    subtotal = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    gst_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=18)
    gst = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    payment_method = models.CharField(max_length=10, choices=PAYMENT_METHODS, default='Cash')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Invoice {self.invoice_number} - {self.customer_name}"

    class Meta:
        ordering = ['-created_at']

    def get_services_list(self):
        """Convert JSON services to readable list"""
        if isinstance(self.selected_services, str):
            return json.loads(self.selected_services)
        return self.selected_services or []

    def calculate_totals(self, services_data, gst_percentage=18):
        """Calculate subtotal, GST, and total"""
        # Ensure all values are floats
        gst_percentage = float(gst_percentage)
        subtotal = sum(float(service.get('price', 0)) * float(service.get('quantity', 1)) for service in services_data)
        gst = subtotal * (gst_percentage / 100)
        total = subtotal + gst
        return float(subtotal), float(gst), float(total)
