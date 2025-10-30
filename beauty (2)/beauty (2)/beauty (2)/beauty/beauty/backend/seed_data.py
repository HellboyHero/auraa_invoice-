"""
Seed script to populate the database with sample services
"""
import os
import sys
import django

# Add the project directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'salon_backend.settings')
django.setup()

from api.models import Service

def seed_services():
    """Seed the database with comprehensive salon services"""
    services_data = [
        # Threading/Hair Removal
        {'name': 'Eye brows', 'price': 70.00},
        {'name': 'Eye brows', 'price': 50.00},
        {'name': 'Eye brows', 'price': 50.00},
        {'name': 'Chin', 'price': 30.00},
        {'name': 'Fore Head', 'price': 30.00},
        {'name': 'Side locks', 'price': 100.00},
        {'name': 'Full Face Threading', 'price': 500.00},
        
        # Hair Services
        {'name': 'Hair cut', 'price': 700.00},
        {'name': 'Baby hair cut', 'price': 400.00},
        {'name': 'Condition Henna', 'price': 700.00},
        {'name': 'Colour Application', 'price': 1000.00},
        {'name': 'Root Touchup (majirel)', 'price': 1200.00},
        {'name': 'Global Hair Colour', 'price': 3000.00},
        {'name': 'Colouring Henna', 'price': 500.00},
        {'name': 'Blowdry', 'price': 700.00},
        {'name': 'Hair Ironing', 'price': 800.00},
        {'name': 'Hair Tongings', 'price': 1200.00},
        
        # Facial Services
        {'name': 'Fruit Facial', 'price': 1000.00},
        {'name': 'Gold Facial (Natures)', 'price': 1500.00},
        {'name': 'Wire Facial', 'price': 1700.00},
        {'name': 'Bio Whitening', 'price': 3000.00},
        {'name': 'Bio gold', 'price': 3200.00},
        {'name': 'Diamond Facial (shehnaz)', 'price': 2500.00},
        {'name': 'Gold Facial (Shehnaz)', 'price': 2300.00},
        {'name': 'O3 Facial (Gold, Diamond, Whitering)', 'price': 3800.00},
        {'name': 'Corian Glass Facial', 'price': 4000.00},
        {'name': 'Grape Facial', 'price': 1700.00},
        {'name': 'Pearl Facial', 'price': 2000.00},
        {'name': 'Whitering Facial', 'price': 1500.00},
        {'name': 'Chocolate Facial', 'price': 1500.00},
        
        # Cleanup Services
        {'name': 'Fruit Cleanup', 'price': 800.00},
        {'name': 'Gold Cleanup', 'price': 1000.00},
        {'name': 'Shehnaz Gold Cleanup', 'price': 1200.00},
        {'name': 'Shehnaz Diamond Cleanup', 'price': 1300.00},
        {'name': 'O3 Cleanup (Gold, Diamond, Whitening)', 'price': 2500.00},
        
        # Bleach Services
        {'name': 'Face Bleach', 'price': 500.00},
        {'name': 'Upperlip Bleach', 'price': 100.00},
        {'name': 'Face, Neck, Back', 'price': 300.00},
        {'name': 'Full Body Bleach', 'price': 3500.00},
        {'name': 'Full Arms Bleach', 'price': 1000.00},
        {'name': 'Full Legs Bleach', 'price': 1500.00},
        
        # Massage Services
        {'name': 'Heat Massage', 'price': 700.00},
        {'name': 'Hands Massage', 'price': 800.00},
        {'name': 'Head Massage', 'price': 800.00},
        {'name': 'Back massage', 'price': 1200.00},
        
        # Nail Services
        {'name': 'Nails cut & File', 'price': 150.00},
        {'name': 'Nail Polish (hands & Legs)', 'price': 300.00},
        
        # Special Offers
        {'name': 'Special offer (1) {hair cut, Hair Spa, Luxire Pedicure, Half Hands Wax & Half Legs Wax}', 'price': 3999.00},
        {'name': 'Special offer (2) {Whitening Facial (or) Wine Facial, Hair spa, Dtan Pedicure, Full Hands Wax (or) Haircut}', 'price': 2999.00},
        
        # Other
        {'name': 'Each Wat', 'price': 400.00},
    ]
    
    # Clear existing services first
    print("Clearing existing services...")
    Service.objects.all().delete()
    
    for service_data in services_data:
        service = Service.objects.create(
            name=service_data['name'],
            price=service_data['price']
        )
        print(f"Created service: {service.name} - Rs.{service.price}")

if __name__ == '__main__':
    print("Seeding database with sample services...")
    seed_services()
    print("Database seeding completed!")
