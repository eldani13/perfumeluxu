import Image from "next/image";
import { Button } from "./ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { WHATSAPP_NUMBER } from "@/lib/data";
import Link from "next/link";
import Logo from "./logo";

const HeroSection = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, me gustaría hacer una consulta sobre los perfumes LUXE.")}`;

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center gap-6 px-4">
        <Logo className="text-6xl md:text-8xl drop-shadow-lg" />
        <h1 className="text-2xl md:text-4xl font-headline font-semibold italic text-slate-100 drop-shadow-md">
          Perfumes que inspiran lujo y personalidad
        </h1>
        <p className="max-w-2xl text-lg text-slate-200">
          Descubre aromas que cuentan tu historia. Calidad y exclusividad en cada gota.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button size="lg" asChild className="font-bold">
                <Link href="#productos">Ver Catálogo</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="font-bold border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Hablar con un experto
                </a>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
