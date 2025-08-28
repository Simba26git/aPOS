'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  Tag, 
  Edit, 
  Trash2, 
  Plus, 
  Search 
} from 'lucide-react';
import { Category } from '@/types';

interface CategoriesManagementProps {
  categories: Category[];
  onAddCategory: (category: Category) => void;
  onUpdateCategory: (id: string, category: Partial<Category>) => void;
  onDeleteCategory: (id: string) => void;
}

export function CategoriesManagement({
  categories,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory
}: CategoriesManagementProps) {
  const [categorySearch, setCategorySearch] = useState('');
  
  // Dialog states
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [isEditCategoryOpen, setIsEditCategoryOpen] = useState(false);
  const [isDeleteCategoryOpen, setIsDeleteCategoryOpen] = useState(false);
  
  // Category form state
  const [categoryForm, setCategoryForm] = useState({
    id: '',
    name: '',
    color: '#3B82F6',
    icon: '',
    sortOrder: 0,
    isActive: true
  });
  
  // Selected category for operations
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  
  // Handle category form submission
  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newCategory: Category = {
      id: categoryForm.id || Date.now().toString(),
      name: categoryForm.name,
      color: categoryForm.color,
      icon: categoryForm.icon,
      sortOrder: categoryForm.sortOrder,
      isActive: categoryForm.isActive,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    if (categoryForm.id) {
      // Edit existing category
      onUpdateCategory(categoryForm.id, newCategory);
      setIsEditCategoryOpen(false);
    } else {
      // Add new category
      onAddCategory(newCategory);
      setIsAddCategoryOpen(false);
    }

    // Reset form
    resetCategoryForm();
  };
  
  // Reset category form
  const resetCategoryForm = () => {
    setCategoryForm({
      id: '',
      name: '',
      color: '#3B82F6',
      icon: '',
      sortOrder: 0,
      isActive: true
    });
  };
  
  // Edit category
  const handleEditCategory = (category: Category) => {
    setCategoryForm({
      id: category.id,
      name: category.name,
      color: category.color,
      icon: category.icon || '',
      sortOrder: category.sortOrder,
      isActive: category.isActive
    });
    setSelectedCategory(category);
    setIsEditCategoryOpen(true);
  };
  
  // Delete category
  const handleDeleteCategory = (category: Category) => {
    setSelectedCategory(category);
    setIsDeleteCategoryOpen(true);
  };
  
  // Confirm delete
  const confirmDelete = () => {
    if (selectedCategory) {
      onDeleteCategory(selectedCategory.id);
      setIsDeleteCategoryOpen(false);
      setSelectedCategory(null);
    }
  };
  
  // Filter categories
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(categorySearch.toLowerCase())
  );
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex-1 space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">Categories</h2>
          <p className="text-sm text-muted-foreground">
            Manage product categories.
          </p>
        </div>
        <Button onClick={() => setIsAddCategoryOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Category
        </Button>
      </div>
      
      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search categories..."
          className="pl-9"
          value={categorySearch}
          onChange={(e) => setCategorySearch(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredCategories.length > 0 ? (
          filteredCategories.map(category => (
            <div 
              key={category.id} 
              className="rounded-md border p-4 hover:bg-muted/50 transition-colors"
              style={{ borderLeft: `4px solid ${category.color}` }}
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-medium">{category.name}</h3>
                  <Badge variant={category.isActive ? 'outline' : 'secondary'} className="mt-1">
                    {category.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="icon" onClick={() => handleEditCategory(category)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteCategory(category)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t flex justify-between items-center text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Tag className="h-3 w-3 mr-1" />
                  <span>Products: {category.products?.length || 0}</span>
                </div>
                <div>
                  Order: {category.sortOrder}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 text-muted-foreground">
            No categories found.
          </div>
        )}
      </div>

      {/* Add Category Dialog */}
      <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCategorySubmit}>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Category Name *</Label>
                <Input
                  id="name"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
                  placeholder="Category name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <div className="flex items-center gap-2">
                  <div 
                    className="h-6 w-6 rounded-md border" 
                    style={{ backgroundColor: categoryForm.color }}
                  />
                  <Input
                    id="color"
                    type="color"
                    value={categoryForm.color}
                    onChange={(e) => setCategoryForm({...categoryForm, color: e.target.value})}
                    className="h-8 w-16 p-0"
                  />
                  <Input
                    value={categoryForm.color}
                    onChange={(e) => setCategoryForm({...categoryForm, color: e.target.value})}
                    className="flex-1"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="icon">Icon (Optional)</Label>
                <Input
                  id="icon"
                  value={categoryForm.icon}
                  onChange={(e) => setCategoryForm({...categoryForm, icon: e.target.value})}
                  placeholder="Icon name or URL"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="sortOrder">Sort Order</Label>
                <Input
                  id="sortOrder"
                  type="number"
                  value={categoryForm.sortOrder}
                  onChange={(e) => setCategoryForm({...categoryForm, sortOrder: Number(e.target.value)})}
                  placeholder="0"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={categoryForm.isActive}
                  onCheckedChange={(checked) => setCategoryForm({...categoryForm, isActive: checked})}
                />
                <Label htmlFor="isActive">Category is active</Label>
              </div>
            </div>
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  resetCategoryForm();
                  setIsAddCategoryOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button type="submit">Add Category</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={isEditCategoryOpen} onOpenChange={setIsEditCategoryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCategorySubmit}>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Category Name *</Label>
                <Input
                  id="edit-name"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
                  placeholder="Category name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-color">Color</Label>
                <div className="flex items-center gap-2">
                  <div 
                    className="h-6 w-6 rounded-md border" 
                    style={{ backgroundColor: categoryForm.color }}
                  />
                  <Input
                    id="edit-color"
                    type="color"
                    value={categoryForm.color}
                    onChange={(e) => setCategoryForm({...categoryForm, color: e.target.value})}
                    className="h-8 w-16 p-0"
                  />
                  <Input
                    value={categoryForm.color}
                    onChange={(e) => setCategoryForm({...categoryForm, color: e.target.value})}
                    className="flex-1"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-icon">Icon (Optional)</Label>
                <Input
                  id="edit-icon"
                  value={categoryForm.icon}
                  onChange={(e) => setCategoryForm({...categoryForm, icon: e.target.value})}
                  placeholder="Icon name or URL"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-sortOrder">Sort Order</Label>
                <Input
                  id="edit-sortOrder"
                  type="number"
                  value={categoryForm.sortOrder}
                  onChange={(e) => setCategoryForm({...categoryForm, sortOrder: Number(e.target.value)})}
                  placeholder="0"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="edit-isActive"
                  checked={categoryForm.isActive}
                  onCheckedChange={(checked) => setCategoryForm({...categoryForm, isActive: checked})}
                />
                <Label htmlFor="edit-isActive">Category is active</Label>
              </div>
            </div>
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  resetCategoryForm();
                  setIsEditCategoryOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Category Dialog */}
      <Dialog open={isDeleteCategoryOpen} onOpenChange={setIsDeleteCategoryOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Category</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p>Are you sure you want to delete <strong>{selectedCategory?.name}</strong>?</p>
            <p className="text-sm text-muted-foreground mt-2">
              This may affect products assigned to this category.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteCategoryOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
