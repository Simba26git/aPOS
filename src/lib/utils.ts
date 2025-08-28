import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Sale } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Currency formatting for Zimbabwe (supports USD, ZWL, etc.)
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  const formatter = new Intl.NumberFormat('en-ZW', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  
  return formatter.format(amount);
}

// Format phone numbers for Zimbabwe
export function formatPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Zimbabwe phone number formatting
  if (cleaned.startsWith('263')) {
    // International format
    return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  } else if (cleaned.startsWith('0')) {
    // Local format
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
  }
  
  return phone;
}

// Generate receipt PDF
export async function generateReceiptPDF(data: {
  sale: Sale;
  business: {
    name: string;
    address: string;
    phone: string;
    email: string;
  };
}) {
  try {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [80, 200], // Thermal printer size
    });

    // Set font and initial position
    doc.setFont('helvetica');
    let yPos = 10;

    // Business header
    doc.setFontSize(14);
    doc.text(data.business.name, 40, yPos, { align: 'center' });
    yPos += 6;

    doc.setFontSize(8);
    doc.text(data.business.address, 40, yPos, { align: 'center' });
    yPos += 4;
    doc.text(`Tel: ${data.business.phone}`, 40, yPos, { align: 'center' });
    yPos += 4;
    doc.text(data.business.email, 40, yPos, { align: 'center' });
    yPos += 10;

    // Sale details
    doc.setFontSize(10);
    doc.text(`Receipt: ${data.sale.saleNumber}`, 5, yPos);
    yPos += 5;
    doc.text(`Date: ${data.sale.createdAt.toLocaleDateString()}`, 5, yPos);
    yPos += 5;
    doc.text(`Time: ${data.sale.createdAt.toLocaleTimeString()}`, 5, yPos);
    yPos += 5;
    doc.text(`Cashier: ${data.sale.user.name}`, 5, yPos);
    yPos += 10;

    // Line separator
    doc.text('----------------------------------------', 5, yPos);
    yPos += 5;

    // Items
    data.sale.items.forEach((item) => {
      doc.text(`${item.quantity}x ${item.product.name}`, 5, yPos);
      doc.text(formatCurrency(item.lineTotal), 70, yPos, { align: 'right' });
      yPos += 4;
    });

    yPos += 5;
    doc.text('----------------------------------------', 5, yPos);
    yPos += 5;

    // Totals
    doc.text(`Subtotal: ${formatCurrency(data.sale.subtotal)}`, 5, yPos);
    yPos += 4;
    
    if (data.sale.discountAmount > 0) {
      doc.text(`Discount: -${formatCurrency(data.sale.discountAmount)}`, 5, yPos);
      yPos += 4;
    }
    
    doc.text(`Tax: ${formatCurrency(data.sale.taxAmount)}`, 5, yPos);
    yPos += 4;
    
    doc.setFontSize(12);
    doc.text(`TOTAL: ${formatCurrency(data.sale.total)}`, 5, yPos);
    yPos += 10;

    // Payment methods
    doc.setFontSize(10);
    data.sale.payments.forEach((payment) => {
      doc.text(`${payment.method}: ${formatCurrency(payment.amount)}`, 5, yPos);
      yPos += 4;
    });

    yPos += 10;
    doc.setFontSize(8);
    doc.text('Thank you for your business!', 40, yPos, { align: 'center' });

    // Print the PDF using a more reliable approach
    try {
      // Set up auto-print
      doc.autoPrint();
      
      // Generate a blob URL for the PDF
      const pdfBlob = doc.output('blob');
      const blobUrl = URL.createObjectURL(pdfBlob);
      
      // Create an iframe to trigger printing
      const printIframe = document.createElement('iframe');
      printIframe.style.position = 'absolute';
      printIframe.style.left = '-9999px';
      printIframe.style.top = '-9999px';
      printIframe.style.width = '0';
      printIframe.style.height = '0';
      printIframe.src = blobUrl;
      
      // Add the iframe to the DOM to trigger printing
      document.body.appendChild(printIframe);
      
      // Automatically open the print dialog
      printIframe.onload = () => {
        try {
          printIframe.contentWindow?.print();
          
          // Clean up after a delay to ensure print dialog has time to open
          setTimeout(() => {
            document.body.removeChild(printIframe);
            URL.revokeObjectURL(blobUrl);
          }, 1000);
        } catch (e) {
          console.error('Error in print dialog:', e);
          // Fallback to window approach
          doc.output('dataurlnewwindow');
        }
      };
    } catch (e) {
      console.error('Error printing receipt directly:', e);
      
      // Fallback to download
      doc.save(`receipt-${data.sale.saleNumber}.pdf`);
    }
  } catch (error) {
    console.error('Error generating receipt PDF:', error);
  }
}

// Debounce function for search
export function debounce<T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): T {
  let timeoutId: NodeJS.Timeout;
  return ((...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  }) as T;
}

// Specific debounce for string functions
export function debounceString(
  func: (value: string) => void,
  delay: number
): (value: string) => void {
  let timeoutId: NodeJS.Timeout;
  return (value: string) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(value), delay);
  };
}

// Generate unique sale number
export function generateSaleNumber(): string {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const time = now.getTime().toString().slice(-6);
  
  return `${year}${month}${day}-${time}`;
}

// Offline storage utilities
export const offlineStorage = {
  saveTransaction: (transaction: Record<string, unknown>) => {
    const transactions = JSON.parse(localStorage.getItem('offline_transactions') || '[]');
    transactions.push({
      ...transaction,
      id: generateSaleNumber(),
      timestamp: new Date().toISOString(),
      synced: false,
    });
    localStorage.setItem('offline_transactions', JSON.stringify(transactions));
  },

  getUnsynced: () => {
    const transactions = JSON.parse(localStorage.getItem('offline_transactions') || '[]');
    return transactions.filter((t: Record<string, unknown>) => !t.synced);
  },

  markSynced: (transactionId: string) => {
    const transactions = JSON.parse(localStorage.getItem('offline_transactions') || '[]');
    const updated = transactions.map((t: Record<string, unknown>) =>
      t.id === transactionId ? { ...t, synced: true } : t
    );
    localStorage.setItem('offline_transactions', JSON.stringify(updated));
  },
};

// Validate Zimbabwe phone number
export function validateZimbabwePhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  
  // Check for Zimbabwe mobile numbers
  const patterns = [
    /^263[7-9]\d{8}$/, // International format
    /^0[7-9]\d{8}$/, // Local format
  ];
  
  return patterns.some(pattern => pattern.test(cleaned));
}

// Calculate loyalty points (1 point per USD spent)
export function calculateLoyaltyPoints(amount: number): number {
  return Math.floor(amount);
}

// Format date for Zimbabwe locale
export function formatDate(date: Date | string, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-ZW', {
    timeZone: 'Africa/Harare',
    ...options,
  });
}

// Format time for Zimbabwe locale
export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-ZW', {
    timeZone: 'Africa/Harare',
    hour12: false,
  });
}
