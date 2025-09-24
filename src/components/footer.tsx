import Link from "next/link";
import Logo from "./logo";
import { socialLinks } from "@/lib/data";
import { Instagram, Facebook, Twitter } from "lucide-react";

const iconComponents: { [key: string]: React.ElementType } = {
  Instagram,
  Facebook,
  Twitter,
};

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border/50 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo />
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Perfumes de autor que inspiran lujo y definen tu personalidad única.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold tracking-wider text-muted-foreground uppercase">Contacto</h4>
            <ul className="text-sm">
              <li><a href="mailto:contacto@luxe.com" className="hover:text-primary">contacto@luxe.com</a></li>
              <li><p>Av. Siempre Viva 123, Springfield</p></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold tracking-wider text-muted-foreground uppercase mb-2">Síguenos</h4>
            <div className="flex justify-center md:justify-start gap-4">
              {socialLinks.map((link) => {
                const Icon = iconComponents[link.name];
                return (
                  <Link key={link.name} href={link.href} passHref>
                    <span className="sr-only">{link.name}</span>
                    <Icon className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} LUXE Parfum. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
