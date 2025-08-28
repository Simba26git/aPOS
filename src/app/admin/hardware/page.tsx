'use client';

import React from 'react';
import { Separator } from '@/components/ui/separator';
import HardwareStatus from '@/components/HardwareStatus';

export default function HardwarePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center text-sm text-muted-foreground">
        <span>Admin</span>
        <span className="mx-2">/</span>
        <span>Hardware</span>
      </div>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Hardware Management</h1>
        <p className="text-muted-foreground">
          Monitor and configure external barcode scanners and thermal printers for your POS system.
        </p>
      </div>

      <Separator />

      <HardwareStatus />
    </div>
  );
}
