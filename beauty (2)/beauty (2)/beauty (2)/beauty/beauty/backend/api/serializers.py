from rest_framework import serializers
from .models import Service, Invoice


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'name', 'price']  # Only essential fields for faster response
        # Excluded created_at and updated_at for faster API response


class InvoiceSerializer(serializers.ModelSerializer):
    services_list = serializers.SerializerMethodField()
    # Make optional fields tolerant to empty input
    customer_age = serializers.IntegerField(required=False, allow_null=True)
    customer_email = serializers.CharField(required=False, allow_blank=True)
    customer_address = serializers.CharField(required=False, allow_blank=True)
    customer_mobile = serializers.CharField(required=False, allow_blank=True)
    
    class Meta:
        model = Invoice
        fields = [
            'id', 'invoice_number', 'customer_name', 'customer_gender', 'customer_address',
            'customer_age', 'customer_mobile', 'customer_email', 'date', 'selected_services',
            'services_list', 'subtotal', 'gst_percentage', 'gst', 'total', 'payment_method', 'created_at', 'updated_at'
        ]
        read_only_fields = ['invoice_number', 'subtotal', 'gst', 'total']
        extra_kwargs = {
            'customer_age': { 'required': False, 'allow_null': True },
            'customer_email': { 'required': False, 'allow_blank': True },
            'customer_address': { 'required': False, 'allow_blank': True },
            'customer_mobile': { 'required': False, 'allow_blank': True },
        }

    def get_services_list(self, obj):
        return obj.get_services_list()

    def create(self, validated_data):
        # Normalize optional/empty values
        if 'customer_age' in validated_data and validated_data['customer_age'] in ['', None]:
            validated_data['customer_age'] = None
        # Coerce blank strings to '' for char fields
        for key in ['customer_email', 'customer_address', 'customer_mobile']:
            if validated_data.get(key) is None:
                validated_data[key] = ''

        # Generate invoice number
        from datetime import datetime
        invoice_count = Invoice.objects.count() + 1
        invoice_number = f"AUR{datetime.now().strftime('%Y%m%d')}{invoice_count:04d}"
        
        # Calculate totals with GST
        services_data = validated_data.get('selected_services', [])
        # Extract GST percentage from request if provided
        gst_percentage = validated_data.get('gst_percentage', 18)
        subtotal, gst, total = Invoice().calculate_totals(services_data, gst_percentage)
        
        validated_data['invoice_number'] = invoice_number
        validated_data['subtotal'] = subtotal
        validated_data['gst_percentage'] = gst_percentage
        validated_data['gst'] = gst
        validated_data['total'] = total
        validated_data['customer_gender'] = validated_data.get('customer_gender', 'Male')
        validated_data['customer_email'] = validated_data.get('customer_email', '')
        validated_data['payment_method'] = validated_data.get('payment_method', 'Cash')
        
        return super().create(validated_data)
