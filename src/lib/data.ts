import type { Product } from "./types";
import { PlaceHolderImages } from "./placeholder-images";

const getImageUrl = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return image ? image.imageUrl : '';
};

const getImageHint = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? image.imageHint : '';
};


export const WHATSAPP_NUMBER = '5491112345678';

export const navLinks = [
  { href: '#productos', label: 'Perfumes' },
  { href: '#sobre-nosotros', label: 'Sobre Nosotros' },
  { href: '#testimonios', label: 'Testimonios' },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Aura de Soie",
    description: "Una fragancia floral y sedosa con notas de jazmín y sándalo.",
    price: 85,
    image: getImageUrl('perfume-1'),
    imageHint: getImageHint('perfume-1'),
  },
  {
    id: 2,
    name: "Nuit Étoilée",
    description: "Un aroma oriental especiado, con toques de vainilla y pachulí.",
    price: 92,
    image: getImageUrl('perfume-2'),
    imageHint: getImageHint('perfume-2'),
  },
  {
    id: 3,
    name: "Jardin d'Or",
    description: "Fresco y cítrico, evoca un paseo por un jardín dorado al amanecer.",
    price: 78,
    image: getImageUrl('perfume-3'),
    imageHint: getImageHint('perfume-3'),
  },
  {
    id: 4,
    name: "Mystique Ambre",
    description: "Profundo y enigmático, con una base de ámbar y maderas nobles.",
    price: 110,
    image: getImageUrl('perfume-4'),
    imageHint: getImageHint('perfume-4'),
  },
    {
    id: 5,
    name: "Rêve de Cashmere",
    description: "Suave y envolvente como el cashmere, con notas de almizcle blanco.",
    price: 95,
    image: getImageUrl('perfume-5'),
    imageHint: getImageHint('perfume-5'),
  },
  {
    id: 6,
    name: "Éclat Magnétique",
    description: "Una explosión de energía con pomelo, vetiver y un toque metálico.",
    price: 88,
    image: getImageUrl('perfume-6'),
    imageHint: getImageHint('perfume-6'),
  },
];

export const testimonials = [
  {
    name: "Sofía L.",
    review: "¡Increíble! El perfume dura todo el día y recibo muchos cumplidos. La presentación es de puro lujo.",
    image: getImageUrl('testimonial-1'),
    imageHint: getImageHint('testimonial-1'),
  },
  {
    name: "Marcos G.",
    review: "La calidad de las fragancias es excepcional. Se nota que usan los mejores ingredientes. Totalmente recomendado.",
    image: getImageUrl('testimonial-2'),
    imageHint: getImageHint('testimonial-2'),
  },
  {
    name: "Valentina R.",
    review: "Comprar en LUXE fue una experiencia genial. El asesoramiento por WhatsApp es súper personalizado.",
    image: getImageUrl('testimonial-3'),
    imageHint: getImageHint('testimonial-3'),
  },
];

export const socialLinks = [
    { name: 'Instagram', href: '#' },
    { name: 'Facebook', href: '#' },
    { name: 'Twitter', href: '#' },
]
