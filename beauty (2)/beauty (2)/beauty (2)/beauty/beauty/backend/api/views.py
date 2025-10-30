from rest_framework import generics, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django.db.models import Sum, Count
from django.db.models.functions import TruncMonth
from datetime import datetime, date
from .models import Service, Invoice
from .serializers import ServiceSerializer, InvoiceSerializer
from django.http import HttpResponse
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.pdfgen import canvas


class ServicePagination(PageNumberPagination):
    """Custom pagination for services - allow up to 1000 items per page"""
    page_size = 1000
    page_size_query_param = 'page_size'
    max_page_size = 1000


class ServiceListCreateView(generics.ListCreateAPIView):
    queryset = Service.objects.all().order_by('name')  # Order for faster rendering
    serializer_class = ServiceSerializer
    pagination_class = ServicePagination
    
    def get_queryset(self):
        # Optimize query - only fetch needed fields, no unnecessary joins
        return Service.objects.all().order_by('name').defer('created_at', 'updated_at')


class ServiceRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer


class InvoiceListCreateView(generics.ListCreateAPIView):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer


class InvoiceRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer


@api_view(['GET'])
def daily_invoices(request):
    """Get all invoices for today"""
    today = date.today()
    invoices = Invoice.objects.filter(date=today).order_by('-created_at')
    serializer = InvoiceSerializer(invoices, many=True)
    
    # Calculate daily totals
    daily_stats = invoices.aggregate(
        total_invoices=Count('id'),
        total_revenue=Sum('total'),
        total_gst=Sum('gst'),
        total_subtotal=Sum('subtotal')
    )
    
    return Response({
        'invoices': serializer.data,
        'stats': daily_stats
    })


@api_view(['GET'])
def monthly_invoices(request):
    """Get invoices for a specific month and year"""
    month = request.GET.get('month')
    year = request.GET.get('year')
    
    if not month or not year:
        return Response({'error': 'Month and year parameters are required'}, 
                       status=status.HTTP_400_BAD_REQUEST)
    
    try:
        month = int(month)
        year = int(year)
    except ValueError:
        return Response({'error': 'Invalid month or year format'}, 
                       status=status.HTTP_400_BAD_REQUEST)
    
    invoices = Invoice.objects.filter(
        date__year=year,
        date__month=month
    ).order_by('-created_at')
    
    serializer = InvoiceSerializer(invoices, many=True)
    
    # Calculate monthly stats
    monthly_stats = invoices.aggregate(
        total_invoices=Count('id'),
        total_revenue=Sum('total'),
        total_gst=Sum('gst'),
        total_subtotal=Sum('subtotal')
    )
    
    return Response({
        'invoices': serializer.data,
        'stats': monthly_stats,
        'month': month,
        'year': year
    })


@api_view(['GET'])
def invoice_stats(request):
    """Get overall invoice statistics"""
    stats = Invoice.objects.aggregate(
        total_invoices=Count('id'),
        total_revenue=Sum('total'),
        total_gst=Sum('gst'),
        total_subtotal=Sum('subtotal')
    )
    
    # Get recent invoices
    recent_invoices = Invoice.objects.order_by('-created_at')[:10]
    recent_serializer = InvoiceSerializer(recent_invoices, many=True)
    
    return Response({
        'overall_stats': stats,
        'recent_invoices': recent_serializer.data
    })


@api_view(['GET'])
def generate_pdf(request, invoice_id):
    """Generate PDF invoice matching AURAA THE UNISEX SALOON design"""
    try:
        invoice = Invoice.objects.get(id=invoice_id)
    except Invoice.DoesNotExist:
        return Response({'error': 'Invoice not found'}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({'error': f'Database error: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    try:
        # Create response with PDF content type
        response = HttpResponse(content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="Invoice_{invoice.invoice_number}.pdf"'
        
        # Create PDF with margins matching preview layout
        buffer = response
        # Use compact margins to reduce extra whitespace while keeping good readability
        doc = SimpleDocTemplate(
            buffer,
            pagesize=A4,
            rightMargin=54, leftMargin=54,  # slightly smaller side margins
            topMargin=24, bottomMargin=54   # add a modest top margin to avoid clipping
        )
    except Exception as e:
        return Response({'error': f'PDF setup error: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    # Container for PDF elements
    elements = []
    
    # Define styles
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=32,
        textColor=colors.white,
        spaceAfter=5,
        alignment=1,  # Center alignment
    )
    
    tagline_style = ParagraphStyle(
        'Tagline',
        parent=styles['Normal'],
        fontSize=12,
        textColor=colors.white,
        alignment=1,
    )
    
    services_style = ParagraphStyle(
        'Services',
        parent=styles['Normal'],
        fontSize=10,
        textColor=colors.white,
        alignment=1,
    )
    
    invoice_title_style = ParagraphStyle(
        'InvoiceTitle',
        parent=styles['Heading2'],
        fontSize=28,
        textColor=colors.black,
        spaceAfter=20,
        alignment=1,
    )
    
    # Dark purple header - matching preview exactly
    header_data = [
        [Paragraph("AURAA", title_style), ''],
        [Paragraph("THE UNISEX SALOON", tagline_style), ''],
        [Paragraph("HAIR | BEAUTY | PROFESSIONAL MAKEUP", services_style), ''],
    ]
    
    header_table = Table(header_data, colWidths=[7.2*inch, 0.3*inch])
    header_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#581c87')),  # Purple-900 matching preview
        ('TEXTCOLOR', (0, 0), (-1, -1), colors.white),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('ALIGN', (0, 0), (0, -1), 'CENTER'),
        ('LEFTPADDING', (0, 0), (0, -1), 6),
        ('RIGHTPADDING', (0, 0), (0, -1), 6),
        ('TOPPADDING', (0, 0), (0, -1), 10),
        ('BOTTOMPADDING', (0, 0), (0, -1), 10),
        ('SPAN', (0, 0), (-1, 0)),
        ('SPAN', (0, 1), (-1, 1)),
        ('SPAN', (0, 2), (-1, 2)),
    ]))
    elements.append(header_table)
    elements.append(Spacer(1, 0.2*inch))
    
    # Invoice Title
    elements.append(Paragraph("INVOICE", invoice_title_style))
    elements.append(Spacer(1, 0.1*inch))
    
    # Invoice Number and Date (side by side) - matching preview
    invoice_info_data = [
        [f"NO. {invoice.invoice_number}", '', f"Date: {invoice.date.strftime('%d %B, %Y')}"],
    ]
    
    invoice_info_table = Table(invoice_info_data, colWidths=[3*inch, 1.2*inch, 3*inch])
    invoice_info_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (0, 0), 'LEFT'),
        ('ALIGN', (2, 0), (2, 0), 'RIGHT'),
        ('FONTNAME', (0, 0), (2, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (2, 0), 11),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
    ]))
    elements.append(invoice_info_table)
    elements.append(Spacer(1, 0.2*inch))
    
    # Billed To and From section - matching preview exactly
    salon_address = "1st Floor, Padmavathi Nilayam, Near Raghuram steels,\nInner Ring Road, Vijayawada - 520 004."
    billed_left_rows = [Paragraph("<b>Billed to:</b>", styles['Normal'])]
    # Dynamically include only provided fields to avoid blank lines
    billed_left_rows.append(Paragraph(f"Name: {invoice.customer_name}", styles['Normal']))
    billed_left_rows.append(Paragraph(f"Gender: {invoice.customer_gender}", styles['Normal']))
    if invoice.customer_age is not None:
        billed_left_rows.append(Paragraph(f"Age: {invoice.customer_age}", styles['Normal']))
    if invoice.customer_mobile:
        billed_left_rows.append(Paragraph(f"Mobile: {invoice.customer_mobile}", styles['Normal']))
    if invoice.customer_address:
        billed_left_rows.append(Paragraph(f"Address: {invoice.customer_address}", styles['Normal']))
    if invoice.customer_email:
        billed_left_rows.append(Paragraph(f"Email: {invoice.customer_email}", styles['Normal']))

    billed_right_rows = [Paragraph("<b>From:</b>", styles['Normal']), Paragraph(salon_address, styles['Normal'])]

    # Build a two-column table where each column is a stacked list
    billed_to_data = [[billed_left_rows, billed_right_rows]]
    
    billed_table = Table(billed_to_data, colWidths=[3.6*inch, 3.6*inch])
    billed_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (0, -1), 'LEFT'),
        ('ALIGN', (1, 0), (1, -1), 'RIGHT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('FONTNAME', (0, 0), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
        ('LEFTPADDING', (0, 0), (0, -1), 0),
        ('RIGHTPADDING', (1, 0), (1, -1), 0),
    ]))
    elements.append(billed_table)
    elements.append(Spacer(1, 0.2*inch))
    
    # Services table - matching preview exactly
    services_list = invoice.get_services_list()
    services_data = [['S.No', 'Services', 'Quantity', 'Price', 'Amount']]
    
    for idx, service in enumerate(services_list, 1):
        price = float(service.get('price', 0))
        quantity = service.get('quantity', 1)
        amount = price * quantity
        # Use Paragraph for service names to handle text wrapping
        service_name = service.get('name', 'Unknown Service')
        services_data.append([
            str(idx),
            Paragraph(service_name, styles['Normal']),
            str(quantity),
            f"{price:,.2f}",
            f"{amount:,.2f}"
        ])
    
    # Column widths matching preview - adjusted for better alignment
    services_table = Table(services_data, colWidths=[0.5*inch, 3.9*inch, 0.8*inch, 1.0*inch, 1.0*inch])
    services_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#e5e7eb')),  # Gray-200 matching preview
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.black),
        ('ALIGN', (0, 0), (0, -1), 'LEFT'),  # S.No left
        ('ALIGN', (1, 0), (1, -1), 'LEFT'),  # Services left
        ('ALIGN', (2, 0), (2, -1), 'CENTER'),  # Quantity center
        ('ALIGN', (3, 0), (3, -1), 'CENTER'),  # Price center
        ('ALIGN', (4, 0), (4, -1), 'RIGHT'),  # Amount right
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 10),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 6),
        ('TOPPADDING', (0, 0), (-1, 0), 6),
        ('BACKGROUND', (0, 1), (-1, -1), colors.white),
        ('TEXTCOLOR', (0, 1), (-1, -1), colors.black),
        ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 1), (-1, -1), 9),
        ('BOTTOMPADDING', (0, 1), (-1, -1), 4),
        ('TOPPADDING', (0, 1), (-1, -1), 4),
        ('GRID', (0, 0), (-1, -1), 1, colors.HexColor('#d1d5db')),  # Border color matching preview
        ('INNERGRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e5e7eb')),
    ]))
    elements.append(services_table)
    elements.append(Spacer(1, 0.2*inch))
    
    # Totals breakdown with subtotal, GST, and total - matching preview exactly
    gst_percentage = float(invoice.gst_percentage) if invoice.gst_percentage else 18.0
    subtotal_value = float(invoice.subtotal) if invoice.subtotal else 0.0
    gst_value = float(invoice.gst) if invoice.gst else 0.0
    total_value = float(invoice.total) if invoice.total else 0.0
    
    total_data = [
        ['Subtotal:', f"{subtotal_value:,.2f}"],
        [f'GST ({gst_percentage}%):', f"{gst_value:,.2f}"],
        ['Total:', f"{total_value:,.2f}"],
    ]
    
    # Right-aligned totals table matching preview
    total_table = Table(total_data, colWidths=[5.5*inch, 1.7*inch])
    total_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (0, -1), 'RIGHT'),  # Labels right-aligned
        ('ALIGN', (1, 0), (1, -1), 'RIGHT'),  # Values right-aligned
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('FONTNAME', (0, 0), (0, -2), 'Helvetica'),
        ('FONTNAME', (0, -1), (0, -1), 'Helvetica-Bold'),
        ('FONTNAME', (1, 0), (1, -2), 'Helvetica'),
        ('FONTNAME', (1, -1), (1, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -2), 10),
        ('FONTSIZE', (0, -1), (-1, -1), 16),  # Slightly smaller to reduce space
        ('TEXTCOLOR', (1, -1), (1, -1), colors.HexColor('#D4AF37')),  # Gold color for total
        ('BOTTOMPADDING', (0, 0), (-1, -2), 4),
        ('TOPPADDING', (0, 0), (-1, -2), 4),
        ('BOTTOMPADDING', (0, -1), (-1, -1), 8),
        ('TOPPADDING', (0, -1), (-1, -1), 8),
        ('LINEABOVE', (0, -1), (1, -1), 2, colors.HexColor('#9ca3af')),  # Border above total
        ('LEFTPADDING', (0, 0), (0, -1), 0),
        ('RIGHTPADDING', (1, 0), (1, -1), 0),
    ]))
    elements.append(total_table)
    elements.append(Spacer(1, 0.2*inch))
    
    # Payment method and note - matching preview
    payment_note_style = ParagraphStyle(
        'PaymentNote',
        parent=styles['Normal'],
        fontSize=10,
        textColor=colors.black,
        leftIndent=0,
        spaceAfter=6,
    )
    
    payment_para = Paragraph(f"<b>Payment method:</b> {invoice.payment_method}", payment_note_style)
    elements.append(payment_para)
    elements.append(Spacer(1, 0.05*inch))
    
    note_para = Paragraph("Note: Thank you for choosing us!", payment_note_style)
    elements.append(note_para)
    
    # Build PDF
    try:
        doc.build(elements)
        return response
    except Exception as e:
        return Response({'error': f'PDF generation failed: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
