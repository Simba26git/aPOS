'use client';

import { motion } from 'framer-motion';
import { Plus, Package, Lock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useProductStore } from '@/stores/product';
import { useCartStore } from '@/stores/cart';
import { usePermissionCheck } from '@/hooks/usePermissionCheck';
import { formatCurrency } from '@/lib/utils';
import { Product } from '@/types';
import { toast } from 'sonner';

export default function ProductGrid() {
  const { getFilteredProducts } = useProductStore();
  const { addItem } = useCartStore();
  const { checkPermission } = usePermissionCheck();
  const products = getFilteredProducts();

  const handleAddToCart = (product: Product) => {
    // Check if user has permission to add items to cart
    if (!checkPermission('cart.modify')) {
      toast.error("🔒 Permission denied: Cannot add items to cart");
      return;
    }
    
    addItem(product, 1);
    toast.success(`✅ Added ${product.name} to cart`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  };

  if (products.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or category filter
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 auto-rows-max"
    >
      {products.map((product) => {
        const stockInfo = product.inventory?.[0];
        const isLowStock = stockInfo && stockInfo.quantity <= stockInfo.reorderPoint;
        const isOutOfStock = stockInfo && stockInfo.quantity === 0;

        return (
          <motion.div
            key={product.id}
            variants={itemVariants}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card className={`h-full cursor-pointer transition-all hover:shadow-lg ${
              isOutOfStock ? 'opacity-50' : ''
            }`}>
              <CardContent className="p-4">
                <div className="aspect-square bg-muted rounded-lg mb-3 flex items-center justify-center relative">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <Package className="h-8 w-8 text-muted-foreground" />
                  )}
                  
                  {/* Stock status badges */}
                  {isOutOfStock && (
                    <Badge variant="destructive" className="absolute top-1 right-1 text-xs">
                      Out
                    </Badge>
                  )}
                  {isLowStock && !isOutOfStock && (
                    <Badge variant="secondary" className="absolute top-1 right-1 text-xs">
                      Low
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem]">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">
                      {formatCurrency(product.basePrice)}
                    </span>
                    
                    {stockInfo && (
                      <span className="text-xs text-muted-foreground">
                        Stock: {stockInfo.quantity}
                      </span>
                    )}
                  </div>

                  <Button
                    size="sm"
                    className="w-full h-8"
                    onClick={() => handleAddToCart(product)}
                    disabled={
                      isOutOfStock || 
                      !checkPermission('cart.modify', false)
                    }
                  >
                    {checkPermission('cart.modify', false) ? (
                      <>
                        <Plus className="h-3 w-3 mr-1" />
                        Add
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3 mr-1" />
                        Locked
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
