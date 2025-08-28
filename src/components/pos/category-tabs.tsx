'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useProductStore } from '@/stores/product';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function CategoryTabs() {
  const { categories, selectedCategory, setSelectedCategory } = useProductStore();

  const handleCategoryClick = (categoryId: string | null, categoryName?: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === null) {
      toast.info("📋 Showing all products");
    } else {
      toast.info(`📂 Filtered by: ${categoryName}`);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
    >
      <motion.div variants={itemVariants}>
        <Button
          variant={selectedCategory === null ? "default" : "outline"}
          size="sm"
          onClick={() => handleCategoryClick(null)}
          className="min-w-fit whitespace-nowrap"
        >
          All Products
        </Button>
      </motion.div>

      {categories
        .filter(category => category.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((category) => (
          <motion.div key={category.id} variants={itemVariants}>
            <Button
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryClick(category.id, category.name)}
              className={cn(
                "min-w-fit whitespace-nowrap relative",
                selectedCategory === category.id && "shadow-md"
              )}
              style={{
                backgroundColor: selectedCategory === category.id ? category.color : undefined,
                borderColor: category.color,
                color: selectedCategory === category.id ? 'white' : category.color,
              }}
            >
              {category.icon && (
                <span className="mr-2 text-sm">{category.icon}</span>
              )}
              {category.name}
              
              {/* Color indicator dot */}
              <div
                className={cn(
                  "absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-background",
                  selectedCategory === category.id ? "bg-white" : ""
                )}
                style={{
                  backgroundColor: selectedCategory === category.id ? 'white' : category.color,
                }}
              />
            </Button>
          </motion.div>
        ))}
    </motion.div>
  );
}
