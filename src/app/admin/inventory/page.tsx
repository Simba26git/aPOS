'use client';

import { useEffect, useState } from 'react';
import { useProductStore } from '@/stores/product';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  Package,
  Search, 
  Plus, 
  Edit, 
  Trash2,
  AlertCircle,
  CheckCircle,
  ArrowDownUp,
  Scan
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { Product } from '@/types';
import { useAuthStore } from '@/stores/auth';
import ManagerDashboard from '@/components/manager/manager-dashboard';
import ProductDialog from '@/components/admin/product-dialog';
import { useBarcode } from '@/hooks/use-barcode';
import { toast } from 'sonner';

export default function InventoryPage() {
  const { user } = useAuthStore();
  const { products, categories, deleteProduct } = useProductStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<keyof Product>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [showProductDialog, setShowProductDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add');
  
  // Return manager dashboard for manager users on other admin pages
  if (user?.role === 'MANAGER' && window.location.pathname !== '/admin/inventory') {
    return <ManagerDashboard />;
  }
  
  // Filter products based on search query
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const fieldA = a[sortField];
    const fieldB = b[sortField];
    
    if (fieldA === undefined || fieldB === undefined) return 0;
    
    const compareResult = 
      typeof fieldA === 'string' && typeof fieldB === 'string'
        ? fieldA.localeCompare(fieldB)
        : Number(fieldA) - Number(fieldB);
        
    return sortDirection === 'asc' ? compareResult : -compareResult;
  });
  
  // Handle sort toggle
  const toggleSort = (field: keyof Product) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  
  // Handler functions for dialog
  const handleAddProduct = () => {
    setSelectedProduct(null);
    setDialogMode('add');
    setShowProductDialog(true);
  };
  
  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setDialogMode('edit');
    setShowProductDialog(true);
  };

  const handleDeleteProduct = (product: Product) => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"? This action cannot be undone.`)) {
      deleteProduct(product.id);
      toast.success(`🗑️ Product "${product.name}" has been deleted successfully`);
    }
  };

  // Barcode scanning functionality
  const handleBarcodeScan = (barcode: string, deviceId?: string) => {
    const product = products.find(p => p.barcode === barcode || p.sku === barcode);
    if (product) {
      setSearchQuery(barcode);
      toast.success(`Product found: ${product.name}${deviceId ? ` (scanned via ${deviceId})` : ''}`);
    } else {
      setSearchQuery(barcode);
      toast.info(`No product found for barcode: ${barcode}. Search field updated.`);
    }
  };

  // Set up barcode scanner
  useBarcode({
    onScan: handleBarcodeScan,
    autoStart: false // Don't auto-start in admin panel
  });
  
  // Function to determine stock status
  const getStockStatus = (product: Product) => {
    const inventory = product.inventory?.[0];
    if (!inventory) return { status: 'unknown', label: 'Unknown', color: 'gray' };
    
    const currentStock = inventory.quantity || 0;
    
    if (currentStock <= 0) {
      return { status: 'out', label: 'Out of Stock', color: 'red' };
    } else if (currentStock < product.minStock) {
      return { status: 'low', label: 'Low Stock', color: 'yellow' };
    } else {
      return { status: 'in', label: 'In Stock', color: 'green' };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800">Inventory Management</h1>
          <p className="text-muted-foreground">Manage your product inventory</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={handleAddProduct}>
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle>Products ({filteredProducts.length})</CardTitle>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input
                placeholder="Search products or scan barcode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-emerald-200 focus:border-emerald-500"
              />
              <Button 
                type="button" 
                size="icon" 
                variant="outline"
                onClick={() => {
                  const { startListening } = useBarcode();
                  startListening();
                  toast.info('Barcode scanner activated. Scan a product barcode.');
                }}
                title="Activate barcode scanner"
              >
                <Scan className="h-4 w-4" />
              </Button>
              <Button type="submit" size="icon" className="bg-emerald-600 hover:bg-emerald-700">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-emerald-50">
                <TableRow>
                  <TableHead 
                    className="cursor-pointer hover:bg-emerald-100"
                    onClick={() => toggleSort('name')}
                  >
                    <div className="flex items-center">
                      Product Name
                      {sortField === 'name' && (
                        <ArrowDownUp className={`ml-1 h-3 w-3 ${sortDirection === 'desc' ? 'transform rotate-180' : ''}`} />
                      )}
                    </div>
                  </TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead 
                    className="cursor-pointer hover:bg-emerald-100 text-right"
                    onClick={() => toggleSort('basePrice')}
                  >
                    <div className="flex items-center justify-end">
                      Price
                      {sortField === 'basePrice' && (
                        <ArrowDownUp className={`ml-1 h-3 w-3 ${sortDirection === 'desc' ? 'transform rotate-180' : ''}`} />
                      )}
                    </div>
                  </TableHead>
                  <TableHead>Stock Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedProducts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      <Package className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No products found.</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  sortedProducts.map((product) => {
                    const stockStatus = getStockStatus(product);
                    const currentStock = product.inventory?.[0]?.quantity || 0;
                    
                    return (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-muted-foreground">SKU: {product.sku}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" style={{
                            backgroundColor: `${product.category?.color}20`,
                            color: product.category?.color || 'inherit',
                            borderColor: product.category?.color || 'inherit'
                          }}>
                            {product.category?.name || 'Uncategorized'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {formatCurrency(product.basePrice)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Badge className={`bg-${stockStatus.color}-100 text-${stockStatus.color}-800 border-${stockStatus.color}-200`}>
                              {stockStatus.label}
                            </Badge>
                            <span className="text-sm">{currentStock} units</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button size="icon" variant="ghost" onClick={() => handleEditProduct(product)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                              onClick={() => handleDeleteProduct(product)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-emerald-800">Low Stock Items</CardTitle>
            <CardDescription>Products that need restocking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {products
                .filter(product => {
                  const currentStock = product.inventory?.[0]?.quantity || 0;
                  return currentStock < product.minStock;
                })
                .map((product) => (
                  <div key={product.id} className="flex items-center justify-between border-b pb-2">
                    <div>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {product.inventory?.[0]?.quantity || 0}/{product.minStock} units
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">
                      Restock needed
                    </Badge>
                  </div>
                ))}
            </div>
            {products.filter(product => {
              const currentStock = product.inventory?.[0]?.quantity || 0;
              return currentStock < product.minStock;
            }).length === 0 && (
              <div className="text-center py-4">
                <CheckCircle className="h-8 w-8 mx-auto text-emerald-500 mb-2" />
                <p className="text-muted-foreground">All products sufficiently stocked</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-emerald-800">Category Distribution</CardTitle>
            <CardDescription>Products by category</CardDescription>
          </CardHeader>
          <CardContent>
            {categories.map((category) => {
              const categoryProducts = products.filter(p => p.categoryId === category.id);
              const percentage = (categoryProducts.length / products.length) * 100;
              
              return (
                <div key={category.id} className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <span>{category.name}</span>
                    <span className="text-sm text-muted-foreground">{categoryProducts.length} products</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-600" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <ProductDialog
        open={showProductDialog}
        onOpenChange={setShowProductDialog}
        product={selectedProduct}
        mode={dialogMode}
      />
    </div>
  );
}
