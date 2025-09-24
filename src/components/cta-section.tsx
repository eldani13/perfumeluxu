import { Button } from "./ui/button";
import { WHATSAPP_NUMBER } from "@/lib/data";

const CtaSection = () => {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, me gustaría recibir asesoramiento personalizado sobre sus perfumes.")}`;

  return (
    <section id="cta" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-primary rounded-lg p-8 md:p-12 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary-foreground">¿No sabes cuál elegir?</h2>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Permite que nuestros expertos te guíen en un viaje olfativo para encontrar la fragancia perfecta que resuene con tu personalidad.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8 font-bold text-lg">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Recibir Asesoramiento Gratuito
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
