import { useReceiptStore } from '@/stores/receipt';
import { Sale } from '@/types';

interface PrintReceiptOptions {
  sale: Sale;
  businessInfo?: {
    name: string;
    address?: string;
    phone?: string;
    email?: string;
  };
  showPreview?: boolean;
}

// Create a receipt HTML using the same beautiful design from ReceiptPreview
const createReceiptHTML = (sale: Sale, settings: any, businessInfo: any) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const getFontSize = () => {
    switch (settings.fontSize) {
      case 'small': return '12px';
      case 'large': return '16px';
      default: return '14px';
    }
  };

  const getLogoAlignment = (position: 'left' | 'center' | 'right') => {
    switch (position) {
      case 'center': return 'text-align: center;';
      case 'right': return 'text-align: right;';
      default: return 'text-align: left;';
    }
  };

  return `<!DOCTYPE html>
<html>
<head>
  <title>Receipt #${sale.saleNumber}</title>
  <style>
    @media print {
      @page {
        size: ${settings.receiptWidth}mm auto;
        margin: 0;
      }
      body { margin: 0; padding: 0; }
    }
    
    body {
      font-family: 'Courier New', monospace;
      font-size: ${getFontSize()};
      line-height: 1.4;
      color: #333;
      margin: 0;
      padding: 20px;
      background: white;
      width: ${settings.receiptWidth}mm;
      max-width: ${settings.receiptWidth}mm;
    }
    
    .receipt-container {
      background: white;
      padding: 20px;
      max-width: 100%;
      margin: 0 auto;
    }
    
    .logo-container {
      margin-bottom: 20px;
      ${getLogoAlignment(settings.frontLogoPosition)}
    }
    
    .logo-container img {
      max-width: ${settings.frontLogoWidth}%;
      max-height: 120px;
      height: auto;
      border-radius: 8px;
    }
    
    .business-header {
      text-align: center;
      margin-bottom: 20px;
      border-bottom: 2px solid #ccc;
      padding-bottom: 15px;
    }
    
    .business-name {
      font-size: 20px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
      color: #333;
    }
    
    .business-info {
      font-size: 11px;
      color: #666;
      line-height: 1.3;
    }
    
    .receipt-details {
      text-align: center;
      margin-bottom: 20px;
      background: #f5f5f5;
      padding: 15px;
      border-radius: 8px;
      border: 1px solid #ddd;
    }
    
    .receipt-title {
      font-size: 16px;
      font-weight: bold;
      color: #333;
      margin-bottom: 10px;
    }
    
    .receipt-meta {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      margin-bottom: 8px;
    }
    
    .cashier-info {
      margin-top: 8px;
      color: #0066cc;
      font-weight: bold;
    }
    
    .items-header {
      display: flex;
      justify-content: space-between;
      font-weight: bold;
      font-size: 11px;
      color: #666;
      border-bottom: 1px dashed #999;
      padding-bottom: 8px;
      margin-bottom: 15px;
    }
    
    .item {
      background: #f9f9f9;
      padding: 12px;
      margin-bottom: 8px;
      border-radius: 6px;
      border: 1px solid #eee;
    }
    
    .item-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    
    .item-details {
      flex: 1;
      padding-right: 10px;
    }
    
    .item-name {
      font-weight: bold;
      color: #333;
      margin-bottom: 4px;
    }
    
    .item-barcode {
      font-size: 10px;
      color: #888;
      font-family: monospace;
    }
    
    .item-price-info {
      text-align: right;
    }
    
    .item-calculation {
      font-size: 11px;
      color: #666;
      margin-bottom: 4px;
    }
    
    .item-total {
      font-weight: bold;
      color: #333;
    }
    
    .totals-section {
      border-top: 2px solid #ccc;
      padding-top: 15px;
      margin-bottom: 20px;
    }
    
    .total-line {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 13px;
    }
    
    .discount-line {
      color: #dc3545;
    }
    
    .grand-total {
      display: flex;
      justify-content: space-between;
      font-weight: bold;
      font-size: 16px;
      background: #0066cc;
      color: white;
      padding: 10px;
      border-radius: 6px;
      margin-top: 10px;
    }
    
    .payment-section {
      text-align: center;
      margin-bottom: 20px;
      background: #e8f5e8;
      padding: 15px;
      border-radius: 8px;
      border: 1px solid #c3e6c3;
    }
    
    .payment-method {
      font-weight: bold;
      color: #2d5a2d;
      margin-bottom: 8px;
    }
    
    .payment-details {
      font-size: 13px;
      color: #2d5a2d;
    }
    
    .change-amount {
      color: #0066cc;
      font-weight: bold;
    }
    
    .footer-message {
      text-align: center;
      margin-bottom: 15px;
      background: #fff9c4;
      padding: 12px;
      border-radius: 8px;
      border: 1px solid #f0d000;
      color: #856404;
      font-weight: bold;
    }
    
    .contact-info {
      text-align: center;
      font-size: 11px;
      margin-bottom: 20px;
      background: #e3f2fd;
      padding: 12px;
      border-radius: 8px;
      border: 1px solid #90caf9;
      color: #1565c0;
    }
    
    .contact-title {
      font-weight: bold;
      margin-bottom: 8px;
    }
    
    .back-logo-container {
      margin-bottom: 20px;
      ${getLogoAlignment(settings.backLogoPosition)}
    }
    
    .back-logo-container img {
      max-width: ${settings.backLogoWidth}%;
      max-height: 80px;
      height: auto;
      border-radius: 8px;
    }
    
    .receipt-footer {
      text-align: center;
      font-size: 11px;
      padding-top: 15px;
      border-top: 1px dashed #999;
      color: #666;
    }
    
    .footer-line {
      margin-bottom: 4px;
    }
    
    .footer-timestamp {
      font-size: 10px;
      color: #999;
      margin-top: 8px;
    }
  </style>
</head>
<body>
  <div class="receipt-container">
    ${settings.enableFrontLogo && settings.frontLogo ? `
      <div class="logo-container">
        <img src="${settings.frontLogo}" alt="Business Logo" />
      </div>
    ` : ''}
    
    <div class="business-header">
      <div class="business-name">${businessInfo.name}</div>
      <div class="business-info">
        ${businessInfo.address ? `<div>${businessInfo.address}</div>` : ''}
        ${businessInfo.phone ? `<div>📞 ${businessInfo.phone}</div>` : ''}
        ${businessInfo.email ? `<div>✉️ ${businessInfo.email}</div>` : ''}
      </div>
    </div>
    
    <div class="receipt-details">
      <div class="receipt-title">🧾 RECEIPT</div>
      <div class="receipt-meta">
        <div>
          <strong>Receipt #:</strong><br>
          <span style="font-weight: bold;">#${sale.saleNumber}</span>
        </div>
        <div style="text-align: right;">
          <strong>Date & Time:</strong><br>
          <span style="font-weight: bold;">${formatDate(new Date(sale.createdAt))}</span>
        </div>
      </div>
      ${sale.user ? `<div class="cashier-info">Served by: ${sale.user.name}</div>` : ''}
    </div>
    
    <div class="items-header">
      <span>ITEM</span>
      <span>QTY × PRICE</span>
      <span>TOTAL</span>
    </div>
    
    ${sale.items.map(item => `
      <div class="item">
        <div class="item-row">
          <div class="item-details">
            <div class="item-name">${item.product.name}</div>
            ${item.product.barcode ? `<div class="item-barcode">🏷️ ${item.product.barcode}</div>` : ''}
          </div>
          <div class="item-price-info">
            <div class="item-calculation">${item.quantity} × ${formatCurrency(item.unitPrice)}</div>
            <div class="item-total">${formatCurrency(item.lineTotal)}</div>
          </div>
        </div>
      </div>
    `).join('')}
    
    <div class="totals-section">
      <div class="total-line">
        <span>Subtotal:</span>
        <span>${formatCurrency(sale.subtotal)}</span>
      </div>
      
      ${sale.discountAmount > 0 ? `
        <div class="total-line discount-line">
          <span>💰 Discount:</span>
          <span>-${formatCurrency(sale.discountAmount)}</span>
        </div>
      ` : ''}
      
      <div class="total-line">
        <span>Tax:</span>
        <span>${formatCurrency(sale.taxAmount)}</span>
      </div>
      
      <div class="grand-total">
        <span>💳 TOTAL:</span>
        <span>${formatCurrency(sale.total)}</span>
      </div>
    </div>
    
    ${sale.payments && sale.payments.length > 0 ? `
      <div class="payment-section">
        <div class="payment-method">💳 Payment: ${sale.payments[0].method}</div>
        ${sale.payments[0].method === 'CASH' ? `
          <div class="payment-details">
            <div>Amount Paid: <strong>${formatCurrency(sale.payments[0].amount)}</strong></div>
            ${sale.payments[0].amount > sale.total ? `
              <div class="change-amount">Change: <strong>${formatCurrency(sale.payments[0].amount - sale.total)}</strong></div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    ` : ''}
    
    ${settings.footerMessage ? `
      <div class="footer-message">
        ⭐ ${settings.footerMessage}
      </div>
    ` : ''}
    
    ${settings.contactInfo ? `
      <div class="contact-info">
        <div class="contact-title">📞 Contact Information</div>
        <div>${settings.contactInfo.split('\n').join('<br>')}</div>
      </div>
    ` : ''}
    
    ${settings.enableBackLogo && settings.backLogo ? `
      <div class="back-logo-container">
        <img src="${settings.backLogo}" alt="Back Logo" />
      </div>
    ` : ''}
    
    <div class="receipt-footer">
      <div class="footer-line">🙏 Thank you for your business!</div>
      <div class="footer-line">Please keep this receipt for your records</div>
      <div class="footer-timestamp">Generated by aPOS • ${formatDate(new Date())}</div>
    </div>
  </div>
</body>
</html>`;
};

export const printReceipt = ({ sale, businessInfo, showPreview = false }: PrintReceiptOptions) => {
  const settings = useReceiptStore.getState().settings;
  
  const defaultBusinessInfo = {
    name: 'aPOS Modern Store',
    address: '123 Business Street, City, State 12345',
    phone: '+1 (555) 123-4567',
    email: 'contact@apos.com',
    ...businessInfo
  };

  const receiptHTML = createReceiptHTML(sale, settings, defaultBusinessInfo);

  if (showPreview) {
    // Open receipt in a new window for preview
    const previewWindow = window.open('', '_blank', 'width=400,height=600');
    if (previewWindow) {
      previewWindow.document.write(receiptHTML);
      previewWindow.document.close();
    }
    return;
  }

  // Create a hidden iframe for printing
  const printFrame = document.createElement('iframe');
  printFrame.style.display = 'none';
  document.body.appendChild(printFrame);

  const frameDoc = printFrame.contentWindow?.document;
  if (frameDoc) {
    frameDoc.open();
    frameDoc.write(receiptHTML);
    frameDoc.close();

    // Wait for content to load, then print
    setTimeout(() => {
      printFrame.contentWindow?.print();
      
      // Remove the frame after printing
      setTimeout(() => {
        document.body.removeChild(printFrame);
      }, 1000);
    }, 500);
  }
};

// Function to preview receipt without printing
export const previewReceipt = (options: PrintReceiptOptions) => {
  printReceipt({ ...options, showPreview: true });
};
