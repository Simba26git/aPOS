'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ScanLine } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useProductStore } from '@/stores/product';
import { debounceString } from '@/lib/utils';
import { toast } from 'sonner';

interface SearchBarProps {
  onBarcodeDetected?: (barcode: string) => void;
}

export default function SearchBar({ onBarcodeDetected }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const { setSearchQuery, getProductByBarcode } = useProductStore();

  // Debounced search function
  const debouncedSearch = debounceString((searchQuery: string) => {
    setSearchQuery(searchQuery);
  }, 300);

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  const handleBarcodeInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Check if Enter is pressed (common barcode scanner behavior)
    if (e.key === 'Enter' && query.length > 8) {
      const product = getProductByBarcode(query);
      if (product && onBarcodeDetected) {
        onBarcodeDetected(query);
        toast.success(`📦 Product found: ${product.name}`);
        setQuery('');
      } else if (query.length > 8) {
        toast.error("❌ Product not found for barcode: " + query);
      }
    }
  };

  const toggleScanner = () => {
    setShowScanner(!showScanner);
    if (!showScanner) {
      toast.info("📷 Barcode scanner activated - ready to scan!");
    } else {
      toast.info("📷 Scanner closed");
    }
  };

  return (
    <div className="relative">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search products or scan barcode..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleBarcodeInput}
            className="pl-10 h-12 text-lg"
            autoFocus
          />
        </div>
        
        <Button
          variant={showScanner ? "default" : "outline"}
          size="lg"
          onClick={toggleScanner}
          className="px-4"
        >
          <ScanLine className="h-5 w-5" />
        </Button>
      </div>

      {/* Scanner overlay - placeholder for camera integration */}
      {showScanner && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute top-full left-0 right-0 mt-2 p-4 bg-card rounded-lg border shadow-lg z-50"
        >
          <div className="text-center">
            <div className="w-full h-32 bg-muted rounded-lg flex items-center justify-center mb-3">
              <div className="text-muted-foreground">
                <ScanLine className="h-8 w-8 mx-auto mb-2" />
                <p className="text-sm">Camera scanning would appear here</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Position barcode in the frame to scan automatically
            </p>
            <Button variant="outline" onClick={toggleScanner} size="sm">
              Close Scanner
            </Button>
          </div>
        </motion.div>
      )}

      {/* Quick barcode input hint */}
      {query.length > 5 && query.length < 13 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-full left-0 right-0 mt-1"
        >
          <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs px-3 py-1 rounded">
            Looks like a barcode - press Enter to search
          </div>
        </motion.div>
      )}
    </div>
  );
}
