'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/auth";
import { CheckCircle2, Circle, Info, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function CashierLockScreen() {
  const [pin, setPin] = useState("");
  const { user } = useAuthStore();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple PIN verification for demo
    if (pin === "1234") {
      toast.success("POS unlocked successfully");
      router.push("/pos");
    } else {
      toast.error("Invalid PIN");
      setPin("");
    }
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'C'];

  const handleDigitClick = (digit: string) => {
    if (digit === 'C') {
      setPin("");
      toast.info("PIN cleared");
    } else if (digit && pin.length < 4) {
      setPin(prev => prev + digit);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-muted/50 to-muted p-4">
      <Card className="mx-auto max-w-sm">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-4 text-primary">
              <LockKeyhole className="h-10 w-10" />
            </div>
          </div>
          <CardTitle className="text-2xl">POS Locked</CardTitle>
          <CardDescription>
            Enter your PIN to unlock the POS system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <div className="relative">
                  <Input
                    id="pin"
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="sr-only"
                    maxLength={4}
                    autoFocus
                  />
                  <div className="flex space-x-3">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex h-12 w-12 items-center justify-center rounded-full border-2"
                      >
                        {pin.length > i ? (
                          <Circle className="h-6 w-6 fill-current" />
                        ) : (
                          <Circle className="h-6 w-6 text-muted-foreground/25" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </form>

          <div className="grid grid-cols-3 gap-4 pt-4">
            {digits.map((digit, index) => (
              <Button
                key={index}
                variant={digit === 'C' ? "destructive" : "outline"}
                size="lg"
                className={`h-16 text-xl ${!digit ? 'opacity-0 cursor-default' : ''}`}
                onClick={() => digit && handleDigitClick(digit)}
                disabled={!digit}
              >
                {digit === 'C' ? 'Clear' : digit}
              </Button>
            ))}
          </div>

          <div className="flex items-center space-x-2 rounded-lg border p-4 text-sm">
            <Info className="h-4 w-4 flex-shrink-0" />
            <div>
              <p>Default PIN: <strong>1234</strong></p>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" size="lg" onClick={handleSubmit} disabled={pin.length !== 4}>
            Unlock POS
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
