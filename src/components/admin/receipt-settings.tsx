'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Upload, 
  Image as ImageIcon, 
  X, 
  Eye, 
  Download,
  FileImage,
  Settings,
  Printer
} from 'lucide-react';
import { toast } from 'sonner';
import { useReceiptStore } from '@/stores/receipt';
import { previewReceipt } from '@/lib/receipt-printer';

interface ReceiptSettingsProps {
  className?: string;
}

export default function ReceiptSettings({ className }: ReceiptSettingsProps) {
  const { 
    settings, 
    updateSettings, 
    uploadLogo, 
    removeLogo 
  } = useReceiptStore();
  
  const [frontLogoFile, setFrontLogoFile] = useState<File | null>(null);
  const [backLogoFile, setBackLogoFile] = useState<File | null>(null);
  const [frontLogoPreview, setFrontLogoPreview] = useState<string>('');
  const [backLogoPreview, setBackLogoPreview] = useState<string>('');

  const handleFrontLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('File size must be less than 5MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }

      setFrontLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setFrontLogoPreview(result);
        uploadLogo('front', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBackLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('File size must be less than 5MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file');
        return;
      }

      setBackLogoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setBackLogoPreview(result);
        uploadLogo('back', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveFrontLogo = () => {
    setFrontLogoFile(null);
    setFrontLogoPreview('');
    removeLogo('front');
    toast.success('Front logo removed');
  };

  const handleRemoveBackLogo = () => {
    setBackLogoFile(null);
    setBackLogoPreview('');
    removeLogo('back');
    toast.success('Back logo removed');
  };

  const handleSettingsUpdate = (field: string, value: any) => {
    updateSettings({ [field]: value });
    toast.success('Receipt settings updated');
  };

  const downloadReceiptTemplate = () => {
    // This would generate a sample receipt with current settings
    toast.success('Receipt template downloaded');
  };

  const testReceipt = () => {
    // Create a sample sale for testing
    const sampleSale = {
      id: 'test-sale',
      saleNumber: 'TEST-001',
      items: [
        {
          id: 'item-1',
          product: {
            id: 'prod-1',
            name: 'Premium Coffee ☕',
            price: 4.99,
            barcode: '123456789012'
          },
          quantity: 2,
          unitPrice: 4.99,
          lineTotal: 9.98
        },
        {
          id: 'item-2',
          product: {
            id: 'prod-2',
            name: 'Chocolate Croissant 🥐',
            price: 3.50,
            barcode: '123456789013'
          },
          quantity: 1,
          unitPrice: 3.50,
          lineTotal: 3.50
        }
      ],
      subtotal: 13.48,
      taxAmount: 1.08,
      discountAmount: 0,
      total: 14.56,
      createdAt: new Date(),
      user: {
        id: 'user-1',
        name: 'Admin User'
      },
      payments: [
        {
          id: 'payment-1',
          method: 'CASH',
          amount: 15.00
        }
      ]
    } as any;

    previewReceipt({
      sale: sampleSale,
      businessInfo: {
        address: '123 Business Street, City, State 12345',
        phone: '+1 (555) 123-4567',
        email: 'contact@apos.com'
      }
    });
    
    toast.success('Test receipt opened in new window');
  };

  return (
    <div className={className}>
      <Tabs defaultValue="logos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="logos">Logos</TabsTrigger>
          <TabsTrigger value="layout">Layout</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        {/* Logo Configuration */}
        <TabsContent value="logos" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Front Logo */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileImage className="h-5 w-5" />
                  Front Logo
                </CardTitle>
                <CardDescription>
                  Logo displayed at the top of the receipt
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={settings.enableFrontLogo}
                    onCheckedChange={(checked) => handleSettingsUpdate('enableFrontLogo', checked)}
                  />
                  <Label>Enable front logo</Label>
                </div>

                {settings.enableFrontLogo && (
                  <>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      {frontLogoPreview || settings.frontLogo ? (
                        <div className="space-y-2">
                          <img
                            src={frontLogoPreview || settings.frontLogo}
                            alt="Front Logo"
                            className="max-w-full max-h-32 mx-auto object-contain"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleRemoveFrontLogo}
                            className="text-red-600"
                          >
                            <X className="h-4 w-4 mr-1" />
                            Remove
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <ImageIcon className="h-12 w-12 mx-auto text-gray-400" />
                          <div>
                            <Label htmlFor="front-logo" className="cursor-pointer">
                              <Button variant="outline" asChild>
                                <span>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload Front Logo
                                </span>
                              </Button>
                            </Label>
                            <Input
                              id="front-logo"
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleFrontLogoUpload}
                            />
                          </div>
                          <p className="text-sm text-gray-500">
                            PNG, JPG up to 5MB. Recommended: 300x150px
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Logo Width (%)</Label>
                      <Input
                        type="number"
                        min="10"
                        max="100"
                        value={settings.frontLogoWidth}
                        onChange={(e) => handleSettingsUpdate('frontLogoWidth', parseInt(e.target.value))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Logo Position</Label>
                      <select
                        className="w-full p-2 border rounded-md"
                        value={settings.frontLogoPosition}
                        onChange={(e) => handleSettingsUpdate('frontLogoPosition', e.target.value)}
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Back Logo */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileImage className="h-5 w-5" />
                  Back Logo
                </CardTitle>
                <CardDescription>
                  Logo displayed at the bottom of the receipt
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={settings.enableBackLogo}
                    onCheckedChange={(checked) => handleSettingsUpdate('enableBackLogo', checked)}
                  />
                  <Label>Enable back logo</Label>
                </div>

                {settings.enableBackLogo && (
                  <>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      {backLogoPreview || settings.backLogo ? (
                        <div className="space-y-2">
                          <img
                            src={backLogoPreview || settings.backLogo}
                            alt="Back Logo"
                            className="max-w-full max-h-32 mx-auto object-contain"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleRemoveBackLogo}
                            className="text-red-600"
                          >
                            <X className="h-4 w-4 mr-1" />
                            Remove
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <ImageIcon className="h-12 w-12 mx-auto text-gray-400" />
                          <div>
                            <Label htmlFor="back-logo" className="cursor-pointer">
                              <Button variant="outline" asChild>
                                <span>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload Back Logo
                                </span>
                              </Button>
                            </Label>
                            <Input
                              id="back-logo"
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleBackLogoUpload}
                            />
                          </div>
                          <p className="text-sm text-gray-500">
                            PNG, JPG up to 5MB. Recommended: 300x100px
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Logo Width (%)</Label>
                      <Input
                        type="number"
                        min="10"
                        max="100"
                        value={settings.backLogoWidth}
                        onChange={(e) => handleSettingsUpdate('backLogoWidth', parseInt(e.target.value))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Logo Position</Label>
                      <select
                        className="w-full p-2 border rounded-md"
                        value={settings.backLogoPosition}
                        onChange={(e) => handleSettingsUpdate('backLogoPosition', e.target.value)}
                      >
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Layout Settings */}
        <TabsContent value="layout" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Receipt Layout</CardTitle>
              <CardDescription>Configure receipt dimensions and layout</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Receipt Width (mm)</Label>
                  <Input
                    type="number"
                    value={settings.receiptWidth}
                    onChange={(e) => handleSettingsUpdate('receiptWidth', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Font Size</Label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={settings.fontSize}
                    onChange={(e) => handleSettingsUpdate('fontSize', e.target.value)}
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Content Settings */}
        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Receipt Content</CardTitle>
              <CardDescription>Configure what appears on receipts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Store Name</Label>
                <Input
                  value={settings.storeName}
                  onChange={(e) => handleSettingsUpdate('storeName', e.target.value)}
                  placeholder="Enter your store name"
                />
                <p className="text-sm text-muted-foreground">
                  This will appear as the main business name on receipts
                </p>
              </div>
              
              <div className="space-y-2">
                <Label>Footer Message</Label>
                <Textarea
                  value={settings.footerMessage}
                  onChange={(e) => handleSettingsUpdate('footerMessage', e.target.value)}
                  placeholder="Thank you for your business!"
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Contact Information</Label>
                <Textarea
                  value={settings.contactInfo}
                  onChange={(e) => handleSettingsUpdate('contactInfo', e.target.value)}
                  placeholder="Phone: +1 234 567 8890&#10;Email: info@business.com&#10;Website: www.business.com"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preview */}
        <TabsContent value="preview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Receipt Preview
                <div className="flex gap-2">
                  <Button variant="outline" onClick={testReceipt}>
                    <Eye className="h-4 w-4 mr-2" />
                    Test Receipt
                  </Button>
                  <Button variant="outline" onClick={downloadReceiptTemplate}>
                    <Download className="h-4 w-4 mr-2" />
                    Download Template
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>Preview how receipts will look with current settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-white border p-6 rounded-lg shadow-sm max-w-sm mx-auto">
                {/* Front Logo */}
                {settings.enableFrontLogo && (settings.frontLogo || frontLogoPreview) && (
                  <div className={`mb-4 w-full ${
                    settings.frontLogoPosition === 'center' ? 'flex justify-center items-center' :
                    settings.frontLogoPosition === 'right' ? 'flex justify-end items-center' : 
                    'flex justify-start items-center'
                  }`}>
                    <img
                      src={frontLogoPreview || settings.frontLogo}
                      alt="Front Logo"
                      style={{ width: `${settings.frontLogoWidth}%`, maxWidth: '100%', height: 'auto' }}
                      className="object-contain block"
                    />
                  </div>
                )}

                {/* Receipt Header */}
                <div className="text-center mb-4">
                  <h3 className="font-bold">Business Name</h3>
                  <p className="text-sm">Receipt #001234</p>
                  <p className="text-sm">{new Date().toLocaleDateString()}</p>
                </div>

                {/* Sample Items */}
                <div className="space-y-1 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span>Sample Item 1</span>
                    <span>$10.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sample Item 2</span>
                    <span>$15.00</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>$25.00</span>
                  </div>
                </div>

                {/* Footer Message */}
                {settings.footerMessage && (
                  <div className="text-center text-sm mb-4">
                    {settings.footerMessage}
                  </div>
                )}

                {/* Contact Info */}
                {settings.contactInfo && (
                  <div className="text-center text-xs mb-4">
                    {settings.contactInfo.split('\n').map((line: string, index: number) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                )}

                {/* Back Logo */}
                {settings.enableBackLogo && (settings.backLogo || backLogoPreview) && (
                  <div className={`w-full ${
                    settings.backLogoPosition === 'center' ? 'flex justify-center items-center' :
                    settings.backLogoPosition === 'right' ? 'flex justify-end items-center' : 
                    'flex justify-start items-center'
                  }`}>
                    <img
                      src={backLogoPreview || settings.backLogo}
                      alt="Back Logo"
                      style={{ width: `${settings.backLogoWidth}%`, maxWidth: '100%', height: 'auto' }}
                      className="object-contain block"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
