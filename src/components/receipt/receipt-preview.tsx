'use client';

import { useReceiptStore } from '@/stores/receipt';
import { useBusinessSettingsStore } from '@/stores/business-settings';
import { Sale, SaleItem } from '@/types';

interface ReceiptPreviewProps {
  sale: Sale;
  businessInfo?: {
    name?: string;
    address?: string;
    phone?: string;
    email?: string;
  };
  className?: string;
  printMode?: boolean;
}

export default function ReceiptPreview({ 
  sale, 
  businessInfo = { 
    address: '123 Business Street, City, State 12345',
    phone: '+1 (555) 123-4567',
    email: 'contact@apos.com'
  },
  className = '',
  printMode = false
}: ReceiptPreviewProps) {
  const { settings } = useReceiptStore();
  const { settings: businessSettings } = useBusinessSettingsStore();

  // Use store name from business settings, fallback to receipt settings, then businessInfo.name
  const storeName = businessSettings.storeName || settings.storeName || businessInfo.name || 'aPOS Modern Store';

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: businessSettings.currency || 'USD'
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
      case 'small': return 'text-xs';
      case 'large': return 'text-base';
      default: return 'text-sm';
    }
  };

  const getLogoAlignment = (position: 'left' | 'center' | 'right') => {
    switch (position) {
      case 'center': return 'flex justify-center items-center';
      case 'right': return 'flex justify-end items-center';
      default: return 'flex justify-start items-center';
    }
  };

  return (
    <div 
      className={`bg-white shadow-lg ${printMode ? 'p-6' : 'p-8'} font-mono ${getFontSize()} ${className} max-w-full mx-auto`}
      style={{ 
        width: printMode ? `${settings.receiptWidth}mm` : 'auto',
        maxWidth: printMode ? `${settings.receiptWidth}mm` : '400px',
        minHeight: '600px'
      }}
    >
      {/* Front Logo */}
      {settings.enableFrontLogo && settings.frontLogo && (
        <div className={`mb-6 w-full ${getLogoAlignment(settings.frontLogoPosition)}`}>
          <div className="max-w-full overflow-hidden">
            <img
              src={settings.frontLogo}
              alt="Business Logo"
              style={{ 
                width: `${settings.frontLogoWidth}%`, 
                maxWidth: '100%', 
                height: 'auto',
                maxHeight: '120px'
              }}
              className="object-contain block rounded-lg shadow-sm"
            />
          </div>
        </div>
      )}

      {/* Business Header */}
      <div className="text-center mb-6 border-b-2 border-gray-300 pb-4">
        <h1 className="font-bold text-xl uppercase tracking-wide mb-2 text-gray-800">
          {storeName}
        </h1>
        {businessInfo.address && (
          <div className="text-gray-600 text-xs mb-1 leading-relaxed">
            📍 {businessInfo.address}
          </div>
        )}
        <div className="flex flex-col items-center gap-1 text-xs text-gray-600">
          {businessInfo.phone && (
            <div className="flex items-center gap-1">
              <span className="font-medium">📞</span>
              <span>{businessInfo.phone}</span>
            </div>
          )}
          {businessInfo.email && (
            <div className="flex items-center gap-1">
              <span className="font-medium">✉️</span>
              <span>{businessInfo.email}</span>
            </div>
          )}
        </div>
      </div>

      {/* Receipt Details */}
      <div className="text-center mb-6 bg-gray-50 p-3 rounded-lg border">
        <div className="font-bold text-lg text-gray-800 mb-2">🧾 RECEIPT</div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="text-left">
            <span className="font-medium text-gray-600">Receipt #:</span>
            <div className="font-bold text-gray-800">#{sale.saleNumber}</div>
          </div>
          <div className="text-right">
            <span className="font-medium text-gray-600">Date & Time:</span>
            <div className="font-bold text-gray-800">{formatDate(new Date(sale.createdAt))}</div>
          </div>
        </div>
        {sale.user && (
          <div className="mt-3 text-center bg-blue-50 p-2 rounded-lg border border-blue-200">
            <span className="font-medium text-blue-700">👤 Cashier: </span>
            <span className="font-bold text-blue-800">{sale.user.name}</span>
          </div>
        )}
      </div>

      {/* Items Header */}
      <div className="mb-3">
        <div className="flex justify-between items-center text-xs font-bold text-gray-700 border-b border-dashed border-gray-400 pb-2">
          <span>ITEM</span>
          <span>QTY × PRICE</span>
          <span>TOTAL</span>
        </div>
      </div>

      {/* Items */}
      <div className="mb-6 space-y-3">
        {sale.items.map((item: SaleItem, index: number) => (
          <div key={index} className="bg-gray-50 p-3 rounded-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1 pr-3">
                <div className="font-medium text-gray-800 mb-1">{item.product.name}</div>
                {item.product.barcode && (
                  <div className="text-xs text-gray-500 font-mono">
                    🏷️ {item.product.barcode}
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-600 mb-1">
                  {item.quantity} × {formatCurrency(item.unitPrice)}
                </div>
                <div className="font-bold text-gray-800">
                  {formatCurrency(item.lineTotal)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t-2 border-gray-300 pt-4 mb-6">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium">{formatCurrency(sale.subtotal)}</span>
          </div>
          
          {sale.discountAmount > 0 && (
            <div className="flex justify-between text-sm text-red-600">
              <span>💰 Discount:</span>
              <span className="font-medium">-{formatCurrency(sale.discountAmount)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax:</span>
            <span className="font-medium">{formatCurrency(sale.taxAmount)}</span>
          </div>
        </div>
        
        <div className="flex justify-between font-bold text-lg bg-blue-600 text-white p-3 rounded-lg">
          <span>💳 TOTAL:</span>
          <span>{formatCurrency(sale.total)}</span>
        </div>
      </div>

      {/* Payment Method */}
      {sale.payments && sale.payments.length > 0 && (
        <div className="text-center mb-6 bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="font-bold text-green-800 mb-2">
            💳 Payment: {sale.payments[0].method}
          </div>
          {sale.payments[0].method === 'CASH' && (
            <div className="space-y-1 text-sm text-green-700">
              <div>Amount Paid: <span className="font-bold">{formatCurrency(sale.payments[0].amount)}</span></div>
              {sale.payments[0].amount > sale.total && (
                <div className="text-blue-600">
                  Change: <span className="font-bold">{formatCurrency(sale.payments[0].amount - sale.total)}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Footer Message */}
      {settings.footerMessage && (
        <div className="text-center mb-4 bg-yellow-50 p-3 rounded-lg border border-yellow-200">
          <div className="text-sm text-yellow-800 font-medium">
            ⭐ {settings.footerMessage}
          </div>
        </div>
      )}

      {/* Back Logo */}
      {settings.enableBackLogo && settings.backLogo && (
        <div className={`w-full mb-6 ${getLogoAlignment(settings.backLogoPosition)}`}>
          <div className="max-w-full overflow-hidden">
            <img
              src={settings.backLogo}
              alt="Back Logo"
              style={{ 
                width: `${settings.backLogoWidth}%`, 
                maxWidth: '100%', 
                height: 'auto',
                maxHeight: '80px'
              }}
              className="object-contain block rounded-lg shadow-sm"
            />
          </div>
        </div>
      )}

      {/* Receipt Footer */}
      <div className="text-center text-xs pt-4 border-t border-dashed border-gray-400">
        <div className="space-y-2 text-gray-600">
          <div className="font-medium">🙏 Thank you for your business!</div>
          <div>Please keep this receipt for your records</div>
          <div className="text-xs text-gray-500 mt-2">
            Generated by aPOS • {formatDate(new Date())}
          </div>
        </div>
      </div>
    </div>
  );
}
