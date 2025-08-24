import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sub-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sub-page.html',
  styleUrls: ['./sub-page.scss']
})
export class SubPageComponent implements OnInit {
  pageTitle: string = '';
  pageDescription: string = '';
  pageIcon: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';
  rfqData: any = null;
  poData: any[] = [];
  grData: any[] = [];
  invoiceData: any[] = [];
  paymentAgingData: any[] = [];
  creditDebitMemoData: any[] = [];
  
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const url = this.router.url;
    this.setPageContent(url);
    
    // Load real data for RFQ page
    if (url === '/rfq') {
      this.loadRFQData();
    }
    
    // Load real data for Purchase Order page
    if (url === '/purchase-order') {
      this.loadPOData();
    }
    
    // Load real data for Goods Receipt page
    if (url === '/goods-receipt') {
      this.loadGRData();
    }
    
    // Load real data for Invoice Details page
    if (url === '/invoice-details') {
      this.loadInvoiceData();
    }
    
    // Load real data for Payments and Aging page
    if (url === '/payments') {
      this.loadPaymentAgingData();
    }
    
    // Load real data for Credit/Debit Memo page
    if (url === '/credit-debit-memo') {
      this.loadCreditDebitMemoData();
    }
  }

  loadCreditDebitMemoData() {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found. Please login again.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getVendorCreditDebitMemo(vendorId).subscribe({
      next: (response) => {
        console.log('Credit/Debit Memo response:', response);
        
        const creditDebitMemoResponse = response.Envelope?.Body?.ZFM_VENDOR_CDMEMO_SVResponse?.EV_CD?.item;
        
        if (creditDebitMemoResponse && Array.isArray(creditDebitMemoResponse)) {
          this.creditDebitMemoData = creditDebitMemoResponse.map((item, index) => ({
            id: item.BELNR || `CDM${index + 1}`,
            documentNumber: item.BELNR || 'N/A',
            postingDate: this.formatDate(item.BUDAT) || 'N/A',
            documentDate: this.formatDate(item.BLDAT) || 'N/A',
            currency: item.WAERS || 'N/A',
            userName: item.USNAM || 'N/A',
            companyCode: item.BUKRS || 'N/A',
            debitCreditIndicator: item.SHKZG || 'N/A',
            amount: item.WRBTR || '0',
            fiscalYear: item.GJAHR || 'N/A',
            lineItem: item.BUZEI || 'N/A',
            glAccount: item.HKONT || 'N/A',
            postingKey: item.BSCHL || 'N/A',
            vendorId: item.LIFNR || vendorId,
            clearingDocument: item.AUGBL || 'N/A',
            title: `${item.SHKZG === 'S' ? 'Debit' : 'Credit'} Memo ${item.BELNR || 'Document'}`,
            formattedAmount: `₹${item.WRBTR || '0'}`,
            date: this.formatDate(item.BUDAT) || 'N/A',
            type: item.SHKZG === 'S' ? 'Debit' : 'Credit'
          }));
        } else {
          this.errorMessage = 'No Credit/Debit Memo data available.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Credit/Debit Memo error:', error);
        this.errorMessage = 'Unable to load Credit/Debit Memo data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  loadPaymentAgingData() {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found. Please login again.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getVendorPaymentAging(vendorId).subscribe({
      next: (response) => {
        console.log('Payment Aging response:', response);
        
        const paymentAgingResponse = response.Envelope?.Body?.ZFM_VENDOR_PAYAGE_SVResponse?.EV_PAYAGE?.item;
        
        if (paymentAgingResponse && Array.isArray(paymentAgingResponse)) {
          this.paymentAgingData = paymentAgingResponse.map((item, index) => ({
            id: item.BELNR || `PAY${index + 1}`,
            documentNumber: item.BELNR || 'N/A',
            documentDate: this.formatDate(item.BLDAT) || 'N/A',
            amount: item.WRBTR || '0',
            dueDate: this.formatDate(item.DATS) || 'N/A',
            agingDays: item.AGING || '0',
            title: `Payment ${item.BELNR || 'Document'}`,
            formattedAmount: `₹${item.WRBTR || '0'}`,
            date: this.formatDate(item.BLDAT) || 'N/A'
          }));
        } else {
          this.errorMessage = 'No Payment and Aging data available.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Payment Aging error:', error);
        this.errorMessage = 'Unable to load Payment and Aging data. Please try again later.';
        this.isLoading = false;
      }
    });
  }


  loadInvoiceData() {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found. Please login again.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getVendorInvoice(vendorId).subscribe({
      next: (response) => {
        console.log('Invoice response:', response);
        
        const invoiceResponse = response.Envelope?.Body?.ZFM_VENDOR_INVOICEDISP_SVResponse?.EV_INVOICEDISP?.item;
        
        if (invoiceResponse && Array.isArray(invoiceResponse)) {
          this.invoiceData = invoiceResponse.map((item, index) => ({
            id: item.BELNR || `INV${index + 1}`,
            documentNumber: item.BELNR || 'N/A',
            documentDate: this.formatDate(item.BLDAT) || 'N/A',
            materialNumber: item.MATNR || 'N/A',
            currency: item.WAERS || 'N/A',
            status: 'Processed', // Default status
            title: `Invoice ${item.BELNR || 'Document'}`,
            amount: `${item.WAERS || 'N/A'}`,
            date: this.formatDate(item.BLDAT) || 'N/A'
          }));
        } else {
          this.errorMessage = 'No Invoice data available.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Invoice error:', error);
        this.errorMessage = 'Unable to load Invoice data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  loadGRData() {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found. Please login again.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getVendorGR(vendorId).subscribe({
      next: (response) => {
        console.log('GR response:', response);
        
        const grResponse = response.Envelope?.Body?.ZFM_VENDOR_GR_SVResponse?.EV_GR?.item;
        
        if (grResponse && Array.isArray(grResponse)) {
          this.grData = grResponse.map((item, index) => ({
            id: item.MBLNR || `GR${index + 1}`,
            documentNumber: item.MBLNR || 'N/A',
            materialYear: item.MJAHR || 'N/A',
            postingDate: this.formatDate(item.BUDAT) || 'N/A',
            documentDate: this.formatDate(item.BLDAT) || 'N/A',
            documentType: item.BLART || 'N/A',
            userName: item.USNAM || 'N/A',
            plant: item.WERKS || 'N/A',
            storageLocation: item.LGORT || 'N/A',
            materialNumber: item.MATNR || 'N/A',
            vendorId: item.LIFNR || vendorId,
            quantity: item.MENGE || '0',
            unit: item.MEINS || 'N/A',
            movementType: item.BWART || 'N/A',
            status: 'Received', // Default status
            title: `Material ${item.MATNR || 'Receipt'}`,
            amount: `${item.MENGE || '0'} ${item.MEINS || ''}`,
            date: this.formatDate(item.BUDAT) || 'N/A'
          }));
        } else {
          this.errorMessage = 'No Goods Receipt data available.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('GR error:', error);
        this.errorMessage = 'Unable to load Goods Receipt data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  loadPOData() {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found. Please login again.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getVendorPO(vendorId).subscribe({
      next: (response) => {
        console.log('PO response:', response);
        
        const poResponse = response.Envelope?.Body?.ZFM_VENDOR_PO_SVResponse?.EV_PO?.item;
        
        if (poResponse && Array.isArray(poResponse)) {
          this.poData = poResponse.map((item, index) => ({
            id: item.EBELN || `PO${index + 1}`,
            vendorId: item.LIFNR || vendorId,
            purchasingOrg: item.EKORG || 'N/A',
            orderDate: this.formatDate(item.BEDAT) || 'N/A',
            materialNumber: item.MATNR || 'N/A',
            materialDescription: item.TXZ01 || 'N/A',
            unit: item.MEINS || 'N/A',
            netPrice: item.NETPR || '0',
            currency: item.WAERS || 'N/A',
            quantity: item.MENGE || '0',
            status: 'Confirmed', // Default status
            title: item.TXZ01 || `Material ${item.MATNR}`,
            amount: `${item.NETPR || '0'} ${item.WAERS || ''}`,
            date: this.formatDate(item.BEDAT) || 'N/A'
          }));
        } else {
          this.errorMessage = 'No Purchase Order data available.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('PO error:', error);
        this.errorMessage = 'Unable to load Purchase Order data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  loadRFQData() {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found. Please login again.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getVendorRFQ(vendorId).subscribe({
      next: (response) => {
        console.log('RFQ response:', response);
        
        const rfqResponse = response.Envelope?.Body?.ZFM_VENDOR_RFQ_SVResponse?.EV_RFQ?.item;
        
        if (rfqResponse) {
          this.rfqData = {
            id: rfqResponse.EBELN || 'N/A',
            vendorId: rfqResponse.LIFNR || vendorId,
            documentType: rfqResponse.BSART || 'N/A',
            createdDate: this.formatDate(rfqResponse.AEDAT) || 'N/A',
            validUntil: this.formatDate(rfqResponse.BEDAT) || 'N/A',
            purchasingOrg: rfqResponse.EKORG || 'N/A',
            materialNumber: rfqResponse.MATNR || 'N/A',
            quantity: rfqResponse.MENGE || '0',
            unit: rfqResponse.MEINS || 'N/A',
            netPrice: rfqResponse.NETPR || '0',
            deliveryDate: this.formatDate(rfqResponse.LFDAT) || 'N/A',
            currency: rfqResponse.WAERS || 'N/A',
            status: 'Pending', // Default status since not provided in response
            title: `Material ${rfqResponse.MATNR || 'Request'}`,
            amount: `${rfqResponse.NETPR || '0'} ${rfqResponse.WAERS || ''}`
          };
        } else {
          this.errorMessage = 'No RFQ data available.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('RFQ error:', error);
        this.errorMessage = 'Unable to load RFQ data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  formatDate(dateString: string): string {
    if (!dateString || dateString === '0000-00-00') {
      return 'N/A';
    }
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString();
    } catch (error) {
      return dateString;
    }
  }

  setPageContent(url: string) {
    switch (url) {
      case '/rfq':
        this.pageTitle = 'Request for Quotation';
        this.pageDescription = 'Manage and respond to RFQ requests from customers';
        this.pageIcon = '📋';
        break;
      case '/purchase-order':
        this.pageTitle = 'Purchase Order';
        this.pageDescription = 'View and manage purchase orders';
        this.pageIcon = '📦';
        break;
      case '/goods-receipt':
        this.pageTitle = 'Goods Receipt';
        this.pageDescription = 'Track goods receipt and delivery confirmations';
        this.pageIcon = '🧾';
        break;
      case '/invoice-details':
        this.pageTitle = 'Invoice Details';
        this.pageDescription = 'Manage invoice information and billing details';
        this.pageIcon = '💰';
        break;
      case '/payments':
        this.pageTitle = 'Payments and Aging';
        this.pageDescription = 'Track payment status and aging reports';
        this.pageIcon = '💳';
        break;
      case '/credit-debit-memo':
        this.pageTitle = 'Credit/Debit Memo';
        this.pageDescription = 'Manage credit and debit memo transactions';
        this.pageIcon = '📝';
        break;
      default:
        this.pageTitle = 'Page Not Found';
        this.pageDescription = 'The requested page could not be found';
        this.pageIcon = '❓';
    }
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'pending':
      case 'under review':
        return 'status-pending';
      case 'confirmed':
      case 'approved':
      case 'completed':
      case 'paid':
      case 'received':
      case 'processed':
        return 'status-success';
      case 'submitted':
      case 'in progress':
      case 'processing':
      case 'partial':
        return 'status-info';
      case 'overdue':
      case 'outstanding':
        return 'status-warning';
      case 'delivered':
        return 'status-delivered';
      default:
        return 'status-default';
    }
  }

  getAmountClass(amount: string): string {
    if (amount.startsWith('+')) {
      return 'amount-positive';
    } else if (amount.startsWith('-')) {
      return 'amount-negative';
    }
    return 'amount-neutral';
  }

  // Preview invoice functionality
  previewInvoice(invoice: any) {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.showNotification('Vendor ID not found. Please login again.', 'error');
      return;
    }

    console.log('Preview invoice called with:', {
      vendorId: vendorId,
      documentNumber: invoice.documentNumber,
      invoice: invoice
    });

    this.showNotification('Loading invoice preview...', 'info');

    this.authService.getVendorInvoiceForm(vendorId, invoice.documentNumber).subscribe({
      next: (response) => {
        console.log('Invoice form response:', response);
        
        const pdfData = response.Envelope?.Body?.ZFM_VENDOR_INVOICEFORM_SVResponse?.P_PDF;
        
        if (pdfData) {
          try {
            // Convert base64 to blob
            const binaryString = atob(pdfData);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
            }
            const blob = new Blob([bytes], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            
            // Open PDF in new window for preview
            const previewWindow = window.open(url, '_blank', 'width=800,height=600,scrollbars=yes,resizable=yes');
            
            if (previewWindow) {
              previewWindow.focus();
              // Clean up URL after a delay to allow the window to load
              setTimeout(() => {
                window.URL.revokeObjectURL(url);
              }, 1000);
            } else {
              // Fallback: show alert if popup is blocked
              this.showNotification('Please allow popups to preview the invoice. Alternatively, you can download the invoice directly.', 'error');
              window.URL.revokeObjectURL(url);
            }
          } catch (error) {
            console.error('Error processing PDF data:', error);
            this.showNotification('Error processing invoice data. Please try again.', 'error');
          }
        } else {
          this.showNotification('No invoice data available for preview.', 'error');
        }
      },
      error: (error) => {
        console.error('Invoice form error:', error);
        this.showNotification('Unable to load invoice preview. Please try again later.', 'error');
      }
    });
  }

  // Download invoice functionality
  downloadInvoice(invoice: any) {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.showNotification('Vendor ID not found. Please login again.', 'error');
      return;
    }

    console.log('Download invoice called with:', {
      vendorId: vendorId,
      documentNumber: invoice.documentNumber,
      invoice: invoice
    });

    this.showNotification('Preparing invoice download...', 'info');

    this.authService.getVendorInvoiceForm(vendorId, invoice.documentNumber).subscribe({
      next: (response) => {
        console.log('Invoice form response:', response);
        
        const pdfData = response.Envelope?.Body?.ZFM_VENDOR_INVOICEFORM_SVResponse?.P_PDF;
        
        if (pdfData) {
          try {
            // Convert base64 to blob
            const binaryString = atob(pdfData);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
            }
            const blob = new Blob([bytes], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            
            // Create download link
            const downloadLink = document.createElement('a');
            downloadLink.href = url;
            downloadLink.download = `Invoice_${invoice.documentNumber}_${new Date().toISOString().split('T')[0]}.pdf`;
            
            // Trigger download
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
            
            // Clean up
            window.URL.revokeObjectURL(url);
            
            // Show success message
            this.showNotification(`Invoice ${invoice.documentNumber} downloaded successfully!`, 'success');
          } catch (error) {
            console.error('Error processing PDF data:', error);
            this.showNotification('Error processing invoice data. Please try again.', 'error');
          }
        } else {
          this.showNotification('No invoice data available for download.', 'error');
        }
      },
      error: (error) => {
        console.error('Invoice form error:', error);
        this.showNotification('Unable to download invoice. Please try again later.', 'error');
      }
    });
  }

  // Generate invoice preview content
  private generateInvoicePreviewContent(invoice: any): string {
    const vendorId = this.authService.getVendorId();
    const currentDate = new Date().toLocaleDateString();
    
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Invoice Preview - ${invoice.documentNumber}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background-color: #f5f5f5;
          }
          .invoice-container {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            max-width: 800px;
            margin: 0 auto;
          }
          .invoice-header {
            text-align: center;
            border-bottom: 2px solid #007bff;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .invoice-title {
            color: #007bff;
            font-size: 28px;
            font-weight: bold;
            margin: 0;
          }
          .invoice-subtitle {
            color: #666;
            font-size: 14px;
            margin: 5px 0 0 0;
          }
          .invoice-details {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            margin-bottom: 30px;
          }
          .detail-section {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 6px;
          }
          .detail-section h3 {
            color: #007bff;
            margin: 0 0 15px 0;
            font-size: 16px;
            border-bottom: 1px solid #dee2e6;
            padding-bottom: 8px;
          }
          .detail-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            padding: 4px 0;
          }
          .detail-label {
            font-weight: 600;
            color: #495057;
          }
          .detail-value {
            color: #212529;
          }
          .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            background: #28a745;
            color: white;
          }
          .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #dee2e6;
            color: #6c757d;
            font-size: 12px;
          }
          .print-btn {
            background: #007bff;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            margin: 20px 0;
          }
          .print-btn:hover {
            background: #0056b3;
          }
          @media print {
            body { background: white; margin: 0; }
            .invoice-container { box-shadow: none; }
            .print-btn { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="invoice-container">
          <div class="invoice-header">
            <h1 class="invoice-title">INVOICE PREVIEW</h1>
            <p class="invoice-subtitle">Document #${invoice.documentNumber}</p>
          </div>
          
          <div class="invoice-details">
            <div class="detail-section">
              <h3>Document Information</h3>
              <div class="detail-row">
                <span class="detail-label">Document Number:</span>
                <span class="detail-value">${invoice.documentNumber}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Document Date:</span>
                <span class="detail-value">${invoice.documentDate}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status-badge">${invoice.status}</span></span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Vendor ID:</span>
                <span class="detail-value">${vendorId}</span>
              </div>
            </div>
            
            <div class="detail-section">
              <h3>Material Information</h3>
              <div class="detail-row">
                <span class="detail-label">Material Number:</span>
                <span class="detail-value">${invoice.materialNumber}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Currency:</span>
                <span class="detail-value">${invoice.currency}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Generated On:</span>
                <span class="detail-value">${currentDate}</span>
              </div>
            </div>
          </div>
          
          <button class="print-btn" onclick="window.print()">Print Invoice</button>
          
          <div class="footer">
            <p>This is a system-generated invoice preview from the Vendor Portal.</p>
            <p>Generated on ${currentDate} for Vendor ID: ${vendorId}</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  // Generate invoice content for download
  private generateInvoiceContent(invoice: any): string {
    const vendorId = this.authService.getVendorId();
    const currentDate = new Date().toLocaleDateString();
    
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Invoice ${invoice.documentNumber}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            line-height: 1.6;
          }
          .invoice-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ddd;
          }
          .invoice-header {
            text-align: center;
            border-bottom: 2px solid #007bff;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .invoice-title {
            color: #007bff;
            font-size: 28px;
            font-weight: bold;
            margin: 0;
          }
          .invoice-details {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            margin-bottom: 30px;
          }
          .detail-section {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 6px;
          }
          .detail-section h3 {
            color: #007bff;
            margin: 0 0 15px 0;
            font-size: 16px;
            border-bottom: 1px solid #dee2e6;
            padding-bottom: 8px;
          }
          .detail-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            padding: 4px 0;
          }
          .detail-label {
            font-weight: 600;
            color: #495057;
          }
          .detail-value {
            color: #212529;
          }
          .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            background: #28a745;
            color: white;
          }
          .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #dee2e6;
            color: #6c757d;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="invoice-container">
          <div class="invoice-header">
            <h1 class="invoice-title">INVOICE</h1>
            <p>Document #${invoice.documentNumber}</p>
          </div>
          
          <div class="invoice-details">
            <div class="detail-section">
              <h3>Document Information</h3>
              <div class="detail-row">
                <span class="detail-label">Document Number:</span>
                <span class="detail-value">${invoice.documentNumber}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Document Date:</span>
                <span class="detail-value">${invoice.documentDate}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status-badge">${invoice.status}</span></span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Vendor ID:</span>
                <span class="detail-value">${vendorId}</span>
              </div>
            </div>
            
            <div class="detail-section">
              <h3>Material Information</h3>
              <div class="detail-row">
                <span class="detail-label">Material Number:</span>
                <span class="detail-value">${invoice.materialNumber}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Currency:</span>
                <span class="detail-value">${invoice.currency}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Downloaded On:</span>
                <span class="detail-value">${currentDate}</span>
              </div>
            </div>
          </div>
          
          <div class="footer">
            <p>This is a system-generated invoice from the Vendor Portal.</p>
            <p>Downloaded on ${currentDate} for Vendor ID: ${vendorId}</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  // Show notification (simple implementation)
  private showNotification(message: string, type: 'success' | 'error' | 'info' = 'info') {
    // Simple alert for now - can be enhanced with a proper notification system
    if (type === 'success') {
      alert('✅ ' + message);
    } else if (type === 'error') {
      alert('❌ ' + message);
    } else {
      alert('ℹ️ ' + message);
    }
  }

  // Sample data for demonstration
  getSampleData() {
    const url = this.router.url;
    switch (url) {
      case '/rfq':
        // Return real RFQ data if available, otherwise return empty array
        if (this.rfqData) {
          return [{
            id: this.rfqData.id,
            title: this.rfqData.title,
            status: this.rfqData.status,
            date: this.rfqData.createdDate,
            amount: this.rfqData.amount
          }];
        }
        return [];
      case '/purchase-order':
        // Return real PO data if available, otherwise return empty array
        return this.poData.map(item => ({
          id: item.id,
          title: item.title,
          status: item.status,
          date: item.date,
          amount: item.amount
        }));
      case '/goods-receipt':
        // Return real GR data if available, otherwise return empty array
        return this.grData.map(item => ({
          id: item.id,
          title: item.title,
          status: item.status,
          date: item.date,
          amount: item.amount
        }));
      case '/invoice-details':
        // Return real Invoice data if available, otherwise return empty array
        return this.invoiceData.map(item => ({
          id: item.id,
          title: item.title,
          status: item.status,
          date: item.date,
          amount: item.amount
        }));
      case '/payments':
        // Return real Payment and Aging data if available, otherwise return empty array
        return this.paymentAgingData.map(item => ({
          id: item.id,
          title: item.title,
          status: `${item.agingDays} days`,
          date: item.date,
          amount: item.formattedAmount
        }));
      case '/credit-debit-memo':
        // Return real Credit/Debit Memo data if available, otherwise return empty array
        return this.creditDebitMemoData.map(item => ({
          id: item.id,
          title: item.title,
          status: item.type,
          date: item.date,
          amount: item.formattedAmount
        }));
      default:
        return [];
    }
  }
}
