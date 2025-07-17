import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full py-20 md:py-32 lg:py-40 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-orange-500/[0.05] bg-[length:100px_100px] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
      <div className="container mx-auto text-center px-4 md:px-6 z-10 relative">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
            EksKa Investment
          </h1>
          <p className="mt-6 text-lg text-foreground/80 md:text-xl">
            Konsultasi Portofolio Saham Indonesia & Alat Investasi Cerdas
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="transition-transform duration-300 hover:scale-105">
              <Link href="#contact">Mulai Konsultasi</Link>
            </Button>
          </div>
        </div>
      </div>
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-32 bg-background [mask-image:radial-gradient(ellipse_at_center,white,transparent_60%)]"></div>
    </section>
  );
}
