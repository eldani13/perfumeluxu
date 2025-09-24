import { Gem } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="sobre-nosotros" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-primary/10 p-3 rounded-full mb-6">
                <Gem className="h-8 w-8 text-primary" />
            </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">La Esencia del Lujo</h2>
          <div className="mt-6 space-y-4 text-lg text-muted-foreground">
            <p>
              En LUXE, creemos que un perfume es más que un aroma; es una declaración de identidad, una obra de arte invisible que completa tu presencia. Nacimos de la pasión por la alta perfumería y el deseo de crear fragancias que trascienden lo ordinario.
            </p>
            <p>
              Seleccionamos a mano los ingredientes más puros y exóticos de todo el mundo. Nuestros maestros perfumistas combinan tradición y vanguardia para componer sinfonías olfativas únicas, garantizando una calidad y exclusividad inigualables en cada frasco.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
