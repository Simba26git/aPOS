'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  PackagePlus, 
  Scan, 
  Edit, 
  Trash2, 
  Eye, 
  Search 
} from 'lucide-react';
import { Product, Category } from '@/types';

interface ProductsTableProps {
  products: Product[];
  categories: Category[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (id: string, product: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
}

export function ProductsManagement({
  products,
  categories,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct
}: ProductsTableProps) {
  const [productSearch, setProductSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  
  // Dialog states
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isEditProductOpen, setIsEditProductOpen] = useState(false);
  const [isDeleteProductOpen, setIsDeleteProductOpen] = useState(false);
  const [isViewProductOpen, setIsViewProductOpen] = useState(false);
  
  // Product form state
  const [productForm, setProductForm] = useState({
    id: '',
    name: '',
    description: '',
    sku: '',
    barcode: '',
    categoryId: '',
    basePrice: 0,
    taxRate: 0,
    minStock: 0,
    maxStock: 0,
    unit: 'pcs',
    isActive: true,
    imageUrl: '',
  });
  
  // Selected product for operations
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Generate barcode
  const generateBarcode = () => {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    setProductForm({...productForm, barcode: `POS${timestamp.slice(-6)}${random}`});
  };
  
  // Handle product form submission
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newProduct: Product = {
      id: productForm.id || Date.now().toString(),
      name: productForm.name,
      description: productForm.description,
      barcode: productForm.barcode,
      sku: productForm.sku || `SKU-${Date.now().toString().slice(-6)}`,
      categoryId: productForm.categoryId,
      category: categories.find(c => c.id === productForm.categoryId) || categories[0],
      basePrice: Number(productForm.basePrice),
      taxRate: Number(productForm.taxRate),
      minStock: Number(productForm.minStock),
      maxStock: Number(productForm.maxStock),
      unit: productForm.unit,
      isActive: productForm.isActive,
      imageUrl: productForm.imageUrl,
      inventory: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    if (productForm.id) {
      // Edit existing product
      onUpdateProduct(productForm.id, newProduct);
      setIsEditProductOpen(false);
    } else {
      // Add new product
      onAddProduct(newProduct);
      setIsAddProductOpen(false);
    }

    // Reset form
    resetProductForm();
  };
  
  // Reset product form
  const resetProductForm = () => {
    setProductForm({
      id: '',
      name: '',
      description: '',
      sku: '',
      barcode: '',
      categoryId: '',
      basePrice: 0,
      taxRate: 0,
      minStock: 0,
      maxStock: 0,
      unit: 'pcs',
      isActive: true,
      imageUrl: '',
    });
  };
  
  // Edit product
  const handleEditProduct = (product: Product) => {
    setProductForm({
      id: product.id,
      name: product.name,
      description: product.description || '',
      sku: product.sku,
      barcode: product.barcode || '',
      categoryId: product.categoryId,
      basePrice: product.basePrice,
      taxRate: product.taxRate,
      minStock: product.minStock,
      maxStock: product.maxStock || 0,
      unit: product.unit,
      isActive: product.isActive,
      imageUrl: product.imageUrl || '',
    });
    setSelectedProduct(product);
    setIsEditProductOpen(true);
  };
  
  // Delete product
  const handleDeleteProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteProductOpen(true);
  };
  
  // Confirm delete
  const confirmDelete = () => {
    if (selectedProduct) {
      onDeleteProduct(selectedProduct.id);
      setIsDeleteProductOpen(false);
      setSelectedProduct(null);
    }
  };
  
  // View product details
  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsViewProductOpen(true);
  };
  
  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      product.description?.toLowerCase().includes(productSearch.toLowerCase()) ||
      product.sku.toLowerCase().includes(productSearch.toLowerCase()) ||
      product.barcode?.toLowerCase().includes(productSearch.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === '' || 
      product.categoryId === selectedCategory;
      
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex-1 space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">Products</h2>
          <p className="text-sm text-muted-foreground">
            Manage your products and inventory.
          </p>
        </div>
        <Button onClick={() => setIsAddProductOpen(true)}>
          <PackagePlus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-9"
            value={productSearch}
            onChange={(e) => setProductSearch(e.target.value)}
          />
        </div>
        <Select
          value={selectedCategory}
          onValueChange={setSelectedCategory}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="rounded-md border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="px-4 py-3 font-medium text-left">Product</th>
                <th className="px-4 py-3 font-medium text-left">Category</th>
                <th className="px-4 py-3 font-medium text-left">Price</th>
                <th className="px-4 py-3 font-medium text-left">SKU</th>
                <th className="px-4 py-3 font-medium text-left">Status</th>
                <th className="px-4 py-3 font-medium text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <tr key={product.id} className="border-b hover:bg-muted/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center mr-3">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="h-8 w-8 rounded object-cover"
                            />
                          ) : (
                            <PackagePlus className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                            {product.description || 'No description'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" style={{ 
                        backgroundColor: `${product.category?.color}20`, 
                        color: product.category?.color 
                      }}>
                        {product.category?.name || 'Uncategorized'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      ${product.basePrice.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {product.sku}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={product.isActive ? 'default' : 'secondary'}>
                        {product.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleViewProduct(product)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleEditProduct(product)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(product)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-8 text-center text-muted-foreground" colSpan={6}>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Dialog */}
      <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleProductSubmit}>
            <div className="grid gap-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    value={productForm.name}
                    onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    placeholder="Product name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="categoryId">Category *</Label>
                  <Select
                    value={productForm.categoryId}
                    onValueChange={(value) => setProductForm({...productForm, categoryId: value})}
                    required
                  >
                    <SelectTrigger id="categoryId">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={productForm.description}
                  onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                  placeholder="Product description"
                  rows={3}
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sku">SKU</Label>
                  <Input
                    id="sku"
                    value={productForm.sku}
                    onChange={(e) => setProductForm({...productForm, sku: e.target.value})}
                    placeholder="SKU-123456"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="barcode">Barcode</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="barcode"
                      value={productForm.barcode}
                      onChange={(e) => setProductForm({...productForm, barcode: e.target.value})}
                      placeholder="Barcode"
                      className="flex-1"
                    />
                    <Button type="button" variant="outline" onClick={generateBarcode} className="flex-none">
                      <Scan className="h-4 w-4 mr-2" />
                      Generate
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="basePrice">Base Price *</Label>
                  <Input
                    id="basePrice"
                    type="number"
                    step="0.01"
                    value={productForm.basePrice}
                    onChange={(e) => setProductForm({...productForm, basePrice: Number(e.target.value)})}
                    placeholder="0.00"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    step="0.01"
                    value={productForm.taxRate}
                    onChange={(e) => setProductForm({...productForm, taxRate: Number(e.target.value)})}
                    placeholder="0.00"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minStock">Minimum Stock</Label>
                  <Input
                    id="minStock"
                    type="number"
                    value={productForm.minStock}
                    onChange={(e) => setProductForm({...productForm, minStock: Number(e.target.value)})}
                    placeholder="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="maxStock">Maximum Stock</Label>
                  <Input
                    id="maxStock"
                    type="number"
                    value={productForm.maxStock}
                    onChange={(e) => setProductForm({...productForm, maxStock: Number(e.target.value)})}
                    placeholder="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Input
                    id="unit"
                    value={productForm.unit}
                    onChange={(e) => setProductForm({...productForm, unit: e.target.value})}
                    placeholder="pcs"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                  id="imageUrl"
                  value={productForm.imageUrl}
                  onChange={(e) => setProductForm({...productForm, imageUrl: e.target.value})}
                  placeholder="https://example.com/image.png"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={productForm.isActive}
                  onCheckedChange={(checked) => setProductForm({...productForm, isActive: checked})}
                />
                <Label htmlFor="isActive">Product is active</Label>
              </div>
            </div>
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  resetProductForm();
                  setIsAddProductOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button type="submit">Add Product</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={isEditProductOpen} onOpenChange={setIsEditProductOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleProductSubmit}>
            {/* Same form fields as Add Product */}
            <div className="grid gap-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Product Name *</Label>
                  <Input
                    id="edit-name"
                    value={productForm.name}
                    onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    placeholder="Product name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-categoryId">Category *</Label>
                  <Select
                    value={productForm.categoryId}
                    onValueChange={(value) => setProductForm({...productForm, categoryId: value})}
                    required
                  >
                    <SelectTrigger id="edit-categoryId">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {/* Additional fields same as Add Product form */}
              {/* ... */}
            </div>
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  resetProductForm();
                  setIsEditProductOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Product Dialog */}
      <Dialog open={isDeleteProductOpen} onOpenChange={setIsDeleteProductOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p>Are you sure you want to delete <strong>{selectedProduct?.name}</strong>?</p>
            <p className="text-sm text-muted-foreground mt-2">
              This action cannot be undone.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteProductOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Product Dialog */}
      <Dialog open={isViewProductOpen} onOpenChange={setIsViewProductOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Product Details</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4 py-2">
              <div className="flex items-center">
                <div className="h-20 w-20 rounded-md bg-muted flex items-center justify-center mr-4">
                  {selectedProduct.imageUrl ? (
                    <img
                      src={selectedProduct.imageUrl}
                      alt={selectedProduct.name}
                      className="h-16 w-16 rounded object-cover"
                    />
                  ) : (
                    <PackagePlus className="h-8 w-8 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-medium">{selectedProduct.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedProduct.category?.name || 'Uncategorized'}
                  </p>
                  <Badge className="mt-1" variant={selectedProduct.isActive ? 'default' : 'secondary'}>
                    {selectedProduct.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
              
              <div className="grid gap-2">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="font-medium">Description</div>
                  <div>{selectedProduct.description || 'No description'}</div>
                  
                  <div className="font-medium">SKU</div>
                  <div>{selectedProduct.sku}</div>
                  
                  <div className="font-medium">Barcode</div>
                  <div>{selectedProduct.barcode || 'N/A'}</div>
                  
                  <div className="font-medium">Base Price</div>
                  <div>${selectedProduct.basePrice.toFixed(2)}</div>
                  
                  <div className="font-medium">Tax Rate</div>
                  <div>{selectedProduct.taxRate}%</div>
                  
                  <div className="font-medium">Min Stock</div>
                  <div>{selectedProduct.minStock}</div>
                  
                  <div className="font-medium">Max Stock</div>
                  <div>{selectedProduct.maxStock || 'N/A'}</div>
                  
                  <div className="font-medium">Unit</div>
                  <div>{selectedProduct.unit}</div>
                  
                  <div className="font-medium">Created</div>
                  <div>{new Date(selectedProduct.createdAt).toLocaleDateString()}</div>
                  
                  <div className="font-medium">Updated</div>
                  <div>{new Date(selectedProduct.updatedAt).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsViewProductOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
