'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingCart, User, Users, FileX, Search, AlertTriangle, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { useActivityStore } from '@/stores/activity';
import { useProductStore } from '@/stores/product';
import { usePermissionCheck } from '@/hooks/usePermissionCheck';
import { formatCurrency } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

interface CartSidebarProps {
  onCheckout: () => void;
}

export default function CartSidebar({ onCheckout }: CartSidebarProps) {
  const { 
    cart, 
    updateQuantity, 
    removeItem, 
    clearCart
  } = useCartStore();
  const { user } = useAuthStore();
  const { getLowStockItems } = useProductStore();
  const { checkPermission, checkAction } = usePermissionCheck();

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showVoidDialog, setShowVoidDialog] = useState(false);
  const [showPriceCheckDialog, setShowPriceCheckDialog] = useState(false);
  const [priceCheckProduct, setPriceCheckProduct] = useState('');
  const [priceCheckResults, setPriceCheckResults] = useState<any>(null);
  
  // Get low stock items for warnings
  const lowStockItems = getLowStockItems();
  const lowStockItemsMap = lowStockItems.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<string, typeof lowStockItems[0]>);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    // Check if user can modify cart quantities
    if (!checkPermission('cart.modify')) {
      toast.error("🔒 Permission denied: Cannot modify cart");
      return;
    }
    
    if (newQuantity <= 0) {
      removeItem(productId);
      toast.info("🗑️ Item removed from cart");
    } else {
      updateQuantity(productId, newQuantity);
      toast.success(`✅ Quantity updated to ${newQuantity}`);
    }
  };

  const handleRemoveItem = (productId: string) => {
    // Check if user can remove items from cart
    if (!checkPermission('cart.modify')) {
      toast.error("🔒 Permission denied: Cannot remove items");
      return;
    }
    removeItem(productId);
    toast.info("🗑️ Item removed from cart");
  };

  const handleClearCart = () => {
    // Check if user can clear the entire cart
    if (!checkPermission('cart.clear')) {
      toast.error("🔒 Permission denied: Cannot clear cart");
      return;
    }
    clearCart();
    toast.info("🧹 Cart cleared");
  };
  
  // Function for managers to void a transaction
  const handleVoidTransaction = () => {
    // Check if user has permission to void transactions
    if (!checkAction('transaction.void', cart.total)) {
      return;
    }
    
    // Generate a transaction ID for logging
    const transactionId = `TX-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.floor(Math.random() * 9000 + 1000)}`;
    
    // Calculate the total number of items
    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    
    // Record the void action in activity logs
    useActivityStore.getState().recordVoidTransaction(
      user!.id,
      user!.name,
      user!.role,
      transactionId,
      cart.total,
      totalItems
    );
    
    // Clear the cart
    clearCart();
    setShowVoidDialog(false);
  };
  
  // Function for cashiers to check price
  const handlePriceCheck = () => {
    // Check if user has permission to check prices
    if (!checkPermission('pos.price_check')) {
      return;
    }
    
    // In a real application, this would query the database
    // For now, we'll search the cart items as an example
    const result = cart.items.find((item) => 
      item.product.name.toLowerCase().includes(priceCheckProduct.toLowerCase()) ||
      item.product.barcode === priceCheckProduct
    );
    
    setPriceCheckResults(result?.product || null);
  };

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-80 flex flex-col h-full"
    >
      <Card className="flex-1 flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Cart ({cart.items.length})
            </CardTitle>
            {cart.items.length > 0 && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearCart}
                        disabled={!checkPermission('cart.clear', false)}
                        className="text-muted-foreground hover:text-destructive disabled:opacity-50"
                      >
                        {checkPermission('cart.clear', false) ? (
                          <Trash2 className="h-4 w-4" />
                        ) : (
                          <Lock className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </TooltipTrigger>
                  {!checkPermission('cart.clear', false) && (
                    <TooltipContent>
                      <p>No permission to clear cart</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
          
          {/* Customer Info */}
          <div className="flex items-center gap-2">
            {cart.customer ? (
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4" />
                <span>{cart.customer.name}</span>
                <Badge variant="secondary">
                  {cart.customer.loyaltyPoints} pts
                </Badge>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  // TODO: Add customer selection modal
                  toast.info('Customer selection feature coming soon!');
                }}
                className="flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                Add Customer
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6">
            <AnimatePresence>
              {cart.items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center py-8"
                >
                  <ShoppingCart className="h-12 w-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Add products to get started
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      layout
                      className="bg-muted/50 rounded-lg p-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-background rounded-md flex items-center justify-center">
                          {item.product.imageUrl ? (
                            <img
                              src={item.product.imageUrl}
                              alt={item.product.name}
                              className="w-full h-full object-cover rounded-md"
                            />
                          ) : (
                            <div className="text-xs font-mono">
                              {item.product.sku.slice(-3)}
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1">
                            <h4 className="font-medium text-sm truncate">
                              {item.product.name}
                            </h4>
                            {lowStockItemsMap[item.product.id] && (
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <div className="inline-flex">
                                      <AlertTriangle className="h-3 w-3 text-amber-500" />
                                    </div>
                                  </TooltipTrigger>
                                  <TooltipContent className="bg-amber-50 border-amber-200 text-amber-800">
                                    <p>Low stock: {lowStockItemsMap[item.product.id].currentStock} remaining</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {formatCurrency(item.unitPrice)} each
                          </p>
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-6 w-6 p-0"
                                disabled={!checkPermission('cart.modify', false)}
                                onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                              >
                                {checkPermission('cart.modify', false) ? (
                                  <Minus className="h-3 w-3" />
                                ) : (
                                  <Lock className="h-3 w-3" />
                                )}
                              </Button>
                              
                              <span className="w-8 text-center text-sm font-medium">
                                {item.quantity}
                              </span>
                              
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-6 w-6 p-0"
                                disabled={!checkPermission('cart.modify', false)}
                                onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                              >
                                {checkPermission('cart.modify', false) ? (
                                  <Plus className="h-3 w-3" />
                                ) : (
                                  <Lock className="h-3 w-3" />
                                )}
                              </Button>
                            </div>

                            <div className="text-right">
                              <div className="font-medium text-sm">
                                {formatCurrency(item.lineTotal)}
                              </div>
                              {item.discountRate > 0 && (
                                <div className="text-xs text-green-600">
                                  -{item.discountRate}% off
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                          disabled={!checkPermission('cart.modify', false)}
                          onClick={() => handleRemoveItem(item.productId)}
                        >
                          {checkPermission('cart.modify', false) ? (
                            <Trash2 className="h-3 w-3" />
                          ) : (
                            <Lock className="h-3 w-3" />
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Cart Summary */}
          {cart.items.length > 0 && (
            <div className="border-t mt-4 p-6 space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(cart.subtotal)}</span>
                </div>
                
                {cart.discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(cart.discountAmount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Tax (VAT)</span>
                  <span>{formatCurrency(cart.taxAmount)}</span>
                </div>
                
                <Separator />
                
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatCurrency(cart.total)}</span>
                </div>
                
                {/* Low stock warning - show if any cart items have low stock */}
                {cart.items.some(item => lowStockItemsMap[item.product.id]) && (
                  <div className="flex items-center gap-2 rounded-md bg-amber-50 border border-amber-200 p-2 text-xs text-amber-800">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    <div>
                      Some items in cart have low inventory levels.
                      {(user?.role === 'MANAGER' || user?.role === 'ADMIN') && (
                        <span className="block mt-0.5">Check inventory after checkout.</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3 mt-3">
                {/* Permission-based action buttons */}
                <div className="grid grid-cols-2 gap-2">
                  {checkPermission('transaction.void', false) ? (
                    // Void Transaction Button - Only if user has permission
                    <Button 
                      variant="destructive" 
                      className="flex items-center gap-1" 
                      onClick={() => setShowVoidDialog(true)}
                    >
                      <FileX className="h-4 w-4" />
                      Void Transaction
                    </Button>
                  ) : checkPermission('pos.price_check', false) ? (
                    // Price Check Button - If user can't void but can check prices
                    <Button 
                      variant="secondary" 
                      className="flex items-center gap-1" 
                      onClick={() => setShowPriceCheckDialog(true)}
                    >
                      <Search className="h-4 w-4" />
                      Check Price
                    </Button>
                  ) : (
                    // No special permissions - show locked button
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="outline" 
                            className="flex items-center gap-1" 
                            disabled
                          >
                            <Lock className="h-4 w-4" />
                            Restricted
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>No advanced permissions assigned</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                  
                  <Button 
                    variant="outline" 
                    className="font-medium" 
                    disabled={!checkPermission('cart.clear', false)}
                    onClick={() => handleClearCart()}
                  >
                    {checkPermission('cart.clear', false) ? (
                      <>Clear All</>
                    ) : (
                      <>
                        <Lock className="h-4 w-4 mr-1" />
                        Clear All
                      </>
                    )}
                  </Button>
                </div>
                
                <Button
                  size="lg"
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                  onClick={onCheckout}
                  disabled={cart.items.length === 0 || !checkPermission('pos.process_sales', false)}
                >
                  {checkPermission('pos.process_sales', false) ? (
                    'Proceed to Payment'
                  ) : (
                    <>
                      <Lock className="h-4 w-4 mr-2" />
                      Access Denied
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Void Transaction Dialog - Permission Required */}
      <Dialog open={showVoidDialog} onOpenChange={setShowVoidDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-destructive flex items-center gap-2">
              <FileX className="h-5 w-5" /> Void Transaction
            </DialogTitle>
            <DialogDescription>
              This action will completely void the current transaction. All items will be removed.
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <p className="font-medium">Transaction Summary:</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>Total items: {cart.items.reduce((sum, item) => sum + item.quantity, 0)}</li>
              <li>Total amount: {formatCurrency(cart.total)}</li>
            </ul>
            
            {!checkPermission('transaction.void', false) && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-md">
                <div className="flex items-center gap-2 text-red-800">
                  <Lock className="h-4 w-4" />
                  <span className="text-sm font-medium">Access Denied</span>
                </div>
                <p className="text-sm text-red-700 mt-1">
                  You don't have permission to void transactions.
                </p>
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowVoidDialog(false)}>Cancel</Button>
            <Button 
              variant="destructive" 
              onClick={handleVoidTransaction}
              disabled={!checkPermission('transaction.void', false)}
            >
              {checkPermission('transaction.void', false) ? 'Confirm Void' : 'Access Denied'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Price Check Dialog - Permission Required */}
      <Dialog open={showPriceCheckDialog} onOpenChange={setShowPriceCheckDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" /> Price Check
            </DialogTitle>
            <DialogDescription>
              Search for a product to check its price and details.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            {checkPermission('pos.price_check', false) ? (
              <>
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <Label htmlFor="product-search" className="text-sm mb-1 block">
                      Product Name or Barcode
                    </Label>
                    <Input 
                      id="product-search" 
                      value={priceCheckProduct}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPriceCheckProduct(e.target.value)}
                      placeholder="Type to search..." 
                    />
                  </div>
                  <Button onClick={handlePriceCheck}>Search</Button>
                </div>
                
                {priceCheckResults && (
                  <div className="bg-muted/50 p-4 rounded-md">
                    <h4 className="font-medium">{priceCheckResults.name}</h4>
                    <div className="mt-2 text-sm space-y-1">
                      <p>Price: <span className="font-medium">{formatCurrency(priceCheckResults.basePrice)}</span></p>
                      {priceCheckResults.barcode && (
                        <p>Barcode: {priceCheckResults.barcode}</p>
                      )}
                      {priceCheckResults.description && (
                        <p className="text-muted-foreground">{priceCheckResults.description}</p>
                      )}
                    </div>
                  </div>
                )}
                
                {priceCheckProduct && !priceCheckResults && (
                  <p className="text-muted-foreground text-sm">No products found matching your search.</p>
                )}
              </>
            ) : (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-md">
                <div className="flex items-center gap-2 text-amber-800">
                  <Lock className="h-4 w-4" />
                  <span className="text-sm font-medium">Access Denied</span>
                </div>
                <p className="text-sm text-amber-700 mt-1">
                  You don't have permission to check product prices.
                </p>
              </div>
            )}
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setPriceCheckProduct('');
              setPriceCheckResults(null);
              setShowPriceCheckDialog(false);
            }}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
