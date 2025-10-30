import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'salon_backend.settings')
django.setup()

from api.models import Invoice

# Check if fields exist
print("Testing Invoice model...")
try:
    invoice = Invoice.objects.first()
    if invoice:
        print(f"Invoice fields: {invoice.__dict__.keys()}")
    else:
        print("No invoices found, but model works")
    print("✅ Model is working!")
except Exception as e:
    print(f"❌ Error: {e}")

