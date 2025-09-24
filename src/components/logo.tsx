import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("font-headline text-2xl font-bold tracking-wider text-primary", className)}>
      LUXE
    </div>
  );
};

export default Logo;
