'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  DollarSign, 
  Smartphone, 
  Building, 
  CheckCircle,
  X,
  Lock 
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { useSalesStore } from '@/stores/sales';
import { usePermissionCheck } from '@/hooks/usePermissionCheck';
import { formatCurrency } from '@/lib/utils';
import { printReceipt } from '@/lib/receipt-printer';
import { Sale, SaleItem } from '@/types';

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
}

type PaymentMethod = 'CASH' | 'CARD' | 'MOBILE_MONEY' | 'BANK_TRANSFER';

interface PaymentEntry {
  method: PaymentMethod;
  amount: number;
  reference?: string;
}

export default function PaymentModal({ open, onClose }: PaymentModalProps) {
  const { cart, clearCart, recordCompletedSale } = useCartStore();
  const { user } = useAuthStore();
  const { createSale } = useSalesStore();
  const { checkPermission, checkAction } = usePermissionCheck();
  const [payments, setPayments] = useState<PaymentEntry[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('CASH');
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [reference, setReference] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const totalPaid = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const remainingAmount = Math.max(0, cart.total - totalPaid);
  const change = Math.max(0, totalPaid - cart.total);
  
  // Calculate change for CASH payments specifically
  const cashPayment = payments.find(p => p.method === 'CASH');
  const cashChange = cashPayment ? Math.max(0, cashPayment.amount - cart.total) : 0;
  
  // For cash payments, we're fully paid if cash given is >= total
  // For other payment methods, we're fully paid if total paid == cart total
  const isFullyPaid = cashPayment 
    ? cashPayment.amount >= cart.total 
    : remainingAmount === 0;

  const paymentMethods = [
    { id: 'CASH' as PaymentMethod, name: 'Cash', icon: DollarSign, permission: 'pos.accept_cash' },
    { id: 'CARD' as PaymentMethod, name: 'Card', icon: CreditCard, permission: 'pos.accept_card' },
    { id: 'MOBILE_MONEY' as PaymentMethod, name: 'Mobile Money', icon: Smartphone, permission: 'pos.accept_mobile' },
    { id: 'BANK_TRANSFER' as PaymentMethod, name: 'Bank Transfer', icon: Building, permission: 'pos.accept_bank' },
  ];

  const addPayment = () => {
    const amount = parseFloat(paymentAmount);
    
    // Check if user has permission for the selected payment method
    const method = paymentMethods.find(m => m.id === selectedMethod);
    if (method && !checkPermission(method.permission)) {
      return;
    }
    
    // Allow cash payments with any amount (for change calculation)
    // For other payment methods, restrict to the remaining amount
    const isValidAmount = selectedMethod === 'CASH' 
      ? amount > 0 
      : (amount > 0 && amount <= remainingAmount);
    
    if (isValidAmount) {
      setPayments([...payments, {
        method: selectedMethod,
        amount,
        reference: reference || undefined
      }]);
      setPaymentAmount('');
      setReference('');
    }
  };

  const removePayment = (index: number) => {
    setPayments(payments.filter((_, i) => i !== index));
  };

  const completeSale = async () => {
    if (!isFullyPaid || !user) return;
    
    // Check if user has permission to process sales
    if (!checkAction('pos.process_sales', cart.total)) {
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Convert cart items to sale items
      const saleItems: SaleItem[] = cart.items.map(item => ({
        id: `${item.id}-sale`,
        saleId: '', // Will be set by the store
        sale: {} as Sale,
        productId: item.product.id,
        product: item.product,
        quantity: item.quantity,
        unitPrice: item.product.basePrice,
        discountRate: 0,
        taxRate: item.product.taxRate || 0,
        lineTotal: item.product.basePrice * item.quantity
      }));

      // Create the sale using the sales store
      const sale = await createSale(
        saleItems,
        payments[0]?.method || 'CASH',
        totalPaid,
        cart.customer?.id
      );

      // Generate and print receipt
      try {
        console.log('Printing receipt...');
        
        // Print receipt using our receipt printer utility
        printReceipt({
          sale,
          businessInfo: {
            name: 'aPOS Store',
            address: '123 Main Street, City, State 12345',
            phone: '+1 (555) 123-4567',
            email: 'info@apos.com'
          }
        });
        
        console.log('Receipt printed successfully');
      } catch (error) {
        console.error('Failed to print receipt:', error);
        // Continue with sale completion even if printing fails
      }

      // Record the completed sale for inventory tracking
      recordCompletedSale({...cart});
      
      setShowSuccess(true);
      clearCart();
      
      // Close modal after showing success
      setTimeout(() => {
        handleClose();
      }, 3000);
      
    } catch (error) {
      console.error('Failed to complete sale:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    if (!isProcessing) {
      setPayments([]);
      setPaymentAmount('');
      setReference('');
      setSelectedMethod('CASH');
      setShowSuccess(false);
      onClose();
    }
  };

  if (showSuccess) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            </motion.div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">
              Total: {formatCurrency(cart.total)}
            </p>
            {(change > 0 || cashChange > 0) && (
              <p className="text-lg font-semibold">
                Change: {formatCurrency(cashChange > 0 ? cashChange : change)}
              </p>
            )}
            <Button onClick={handleClose} className="mt-4">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment - {formatCurrency(cart.total)}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Order Summary */}
          <div className="space-y-4">
            <h3 className="font-semibold">Order Summary</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.product.name} x{item.quantity}</span>
                  <span>{formatCurrency(item.product.basePrice * item.quantity)}</span>
                </div>
              ))}
            </div>
            <Separator />
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatCurrency(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>{formatCurrency(cart.taxAmount)}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg">
                <span>Total:</span>
                <span>{formatCurrency(cart.total)}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-4">
            <h3 className="font-semibold">Payment Method</h3>
            <div className="grid grid-cols-2 gap-2">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const hasPermission = checkPermission(method.permission, false);
                return (
                  <Card
                    key={method.id}
                    className={`cursor-pointer transition-colors ${
                      selectedMethod === method.id
                        ? 'ring-2 ring-primary bg-primary/5'
                        : hasPermission 
                          ? 'hover:bg-gray-50'
                          : 'opacity-50 cursor-not-allowed bg-gray-100'
                    }`}
                    onClick={() => hasPermission && setSelectedMethod(method.id)}
                  >
                    <CardContent className="p-3 text-center">
                      {hasPermission ? (
                        <Icon className="h-6 w-6 mx-auto mb-1" />
                      ) : (
                        <Lock className="h-6 w-6 mx-auto mb-1 text-gray-400" />
                      )}
                      <span className={`text-sm ${!hasPermission ? 'text-gray-400' : ''}`}>
                        {method.name}
                      </span>
                      {!hasPermission && (
                        <div className="text-xs text-red-500 mt-1">No Access</div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Payment Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="Enter amount"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                max={selectedMethod === 'CASH' ? undefined : remainingAmount}
              />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPaymentAmount(remainingAmount.toString())}
                  disabled={remainingAmount === 0}
                >
                  Exact Amount
                </Button>
                {selectedMethod === 'CASH' && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      // Common bill denominations for giving change
                      const nextDenomination = cart.total <= 5 ? 5 :
                                            cart.total <= 10 ? 10 : 
                                            cart.total <= 20 ? 20 :
                                            cart.total <= 50 ? 50 : 
                                            cart.total <= 100 ? 100 : 
                                            Math.ceil(cart.total / 100) * 100;
                      setPaymentAmount(nextDenomination.toString());
                    }}
                  >
                    Next Bill
                  </Button>
                )}
              </div>
            </div>

            {selectedMethod !== 'CASH' && (
              <div className="space-y-2">
                <Label htmlFor="reference">Reference (Optional)</Label>
                <Input
                  id="reference"
                  placeholder="Transaction reference"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                />
              </div>
            )}

            <Button
              onClick={addPayment}
              disabled={
                !paymentAmount || 
                parseFloat(paymentAmount) <= 0 || 
                !checkPermission(
                  paymentMethods.find(m => m.id === selectedMethod)?.permission || '', 
                  false
                )
              }
              className="w-full"
            >
              {checkPermission(
                paymentMethods.find(m => m.id === selectedMethod)?.permission || '', 
                false
              ) ? (
                'Add Payment'
              ) : (
                <>
                  <Lock className="h-4 w-4 mr-2" />
                  Access Denied
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Payment Entries */}
        {payments.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Payments</h3>
            {payments.map((payment, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span>{payment.method}: {formatCurrency(payment.amount)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removePayment(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2 border-t">
              <span>Total Paid: {formatCurrency(totalPaid)}</span>
              <span>Remaining: {formatCurrency(remainingAmount)}</span>
            </div>
            {(change > 0 || cashChange > 0) && (
              <div className="text-lg font-semibold text-green-600">
                Change: {formatCurrency(cashChange > 0 ? cashChange : change)}
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isProcessing}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={completeSale}
            disabled={
              !isFullyPaid || 
              isProcessing || 
              !checkPermission('pos.process_sales', false)
            }
            className="flex-1"
          >
            {isProcessing ? 'Processing...' : (
              checkPermission('pos.process_sales', false) ? 
                'Complete Sale' : 
                <>
                  <Lock className="h-4 w-4 mr-2" />
                  Access Denied
                </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
