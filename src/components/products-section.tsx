"use client";

import { useMemo } from 'react';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
import { Button } from "./ui/button";
import { ShoppingCart, MessageCircle, Loader2 } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { WHATSAPP_NUMBER } from '@/lib/data';
import { Skeleton } from './ui/skeleton';

const ProductSkeleton = () => (
  <Card className="group overflow-hidden flex flex-col">
    <CardHeader className="p-0">
      <Skeleton className="aspect-[4/5] w-full" />
    </CardHeader>
    <CardContent className="pt-6 flex-grow flex flex-col">
      <Skeleton className="h-7 w-3/4 mb-2" />
      <Skeleton className="h-4 w-full mb-4" />
      <Skeleton className="h-8 w-1/4 mt-auto" />
    </CardContent>
    <CardFooter className="flex-col sm:flex-row gap-2">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
    </CardFooter>
  </Card>
);

const ProductsSection = () => {
  const { firestore } = useFirebase();
  const { addToCart } = useCart();

  const perfumesCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'perfumes');
  }, [firestore]);

  const { data: products, isLoading } = useCollection<Product>(perfumesCollection);

  const handleWhatsAppInquiry = (productName: string) => {
    const message = `Hola, me interesa el perfume ${productName}.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="productos" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Nuestra Colección</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Cada fragancia es una obra de arte, creada para personas que aprecian la exclusividad.
          </p>
        </div>
        
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => <ProductSkeleton key={i} />)}
          </div>
        )}

        {!isLoading && products && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="group overflow-hidden flex flex-col border-border/50 hover:border-primary/50 transition-colors duration-300">
                <CardHeader className="p-0">
                  <div className="aspect-[4/5] overflow-hidden">
                      <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={500}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                  </div>
                </CardHeader>
                <CardContent className="pt-6 flex-grow flex flex-col">
                  <CardTitle className="font-headline text-2xl">{product.name}</CardTitle>
                  <p className="text-muted-foreground mt-2 flex-grow">{product.description}</p>
                  <p className="text-2xl font-bold text-primary mt-4">${product.price.toFixed(2)}</p>
                </CardContent>
                <CardFooter className="flex-col sm:flex-row gap-2">
                  <Button className="w-full font-semibold" onClick={() => addToCart(product)}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Añadir al carrito
                  </Button>
                  <Button variant="outline" className="w-full font-semibold" onClick={() => handleWhatsAppInquiry(product.name)}>
                    <MessageCircle className="mr-2 h-4 w-4" />
                     Consultar
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && (!products || products.length === 0) && (
            <div className="text-center py-16">
                <p className="text-muted-foreground">No hay perfumes en el catálogo todavía.</p>
            </div>
        )}

      </div>
    </section>
  );
};

export default ProductsSection;
