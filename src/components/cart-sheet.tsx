"use client";

import { useCart } from "@/context/cart-context";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetClose } from "./ui/sheet";
import { ScrollArea } from "./ui/scroll-area";
import Image from "next/image";
import { Trash2, ShoppingBag } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";
import Link from "next/link";

type CartSheetProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export function CartSheet({ open, onOpenChange }: CartSheetProps) {
  const { cartItems, removeFromCart, totalPrice, itemCount } = useCart();

  const handleWhatsAppRedirect = () => {
    const message = `Hola, estoy interesado en los siguientes perfumes:\n\n${cartItems
      .map(item => `- ${item.name} (x${item.quantity})`)
      .join('\n')}\n\nTotal: $${totalPrice.toFixed(2)}`;
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl text-primary">Mi Carrito ({itemCount})</SheetTitle>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow my-4">
              <div className="flex flex-col gap-4 pr-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={64}
                      height={80}
                      className="rounded-md object-cover"
                      data-ai-hint={item.imageHint}
                    />
                    <div className="flex-grow">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} x ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Remover item</span>
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <SheetFooter className="mt-auto">
                <div className="w-full space-y-4">
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total:</span>
                        <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <Button size="lg" className="w-full font-bold" onClick={handleWhatsAppRedirect}>
                        Consultar por WhatsApp
                    </Button>
                </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">Tu carrito está vacío</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Añade perfumes para verlos aquí.
            </p>
            <SheetClose asChild>
                <Button asChild variant="link" className="mt-4 text-primary">
                    <Link href="#productos">Explorar perfumes</Link>
                </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
