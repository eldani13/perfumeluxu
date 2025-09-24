'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFirestore, useFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const perfumeSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  description: z.string().min(1, 'La descripción es requerida'),
  price: z.preprocess((a) => parseFloat(z.string().parse(a)), z.number().positive('El precio debe ser un número positivo')),
  image: z.string().url('Debe ser una URL de imagen válida'),
});

type PerfumeFormValues = z.infer<typeof perfumeSchema>;

export default function AdminPage() {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PerfumeFormValues>({
    resolver: zodResolver(perfumeSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      image: '',
    },
  });

  const onSubmit: SubmitHandler<PerfumeFormValues> = async (data) => {
    if (!firestore) return;
    setIsSubmitting(true);
    
    try {
      const perfumesCollection = collection(firestore, 'perfumes');
      await addDocumentNonBlocking(perfumesCollection, data);
      
      toast({
        title: 'Perfume añadido',
        description: `${data.name} ha sido añadido al catálogo.`,
      });
      
      form.reset();
      router.push('/#productos');
    } catch (error) {
      console.error('Error adding document: ', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo añadir el perfume. Inténtalo de nuevo.',
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto py-24 px-4">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-primary">Añadir Nuevo Perfume</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre del Perfume</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: Aura de Soie" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descripción</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Una fragancia floral y sedosa..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Precio</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="85.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL de la Imagen</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="https://example.com/image.jpg"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full font-bold" disabled={isSubmitting}>
                {isSubmitting ? 'Añadiendo...' : 'Añadir Perfume'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
