import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full pt-20 md:pt-32 lg:pt-40 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-orange-500/[0.05] bg-[length:100px_100px] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
      <div className="container mx-auto px-4 md:px-6 z-10 relative">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left order-2 lg:order-1">
                 <Image 
                    src="https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/20250717_1809_Ilustrasi%20Saham%20Indonesia_simple_compose_01k0c14z95f918kpjxhsjke3dp%20(1).png?updatedAt=1761280533693"
                    alt="Ilustrasi Saham Indonesia"
                    width={500}
                    height={500}
                    className="rounded-lg object-contain mx-auto"
                    data-ai-hint="stock market illustration"
                    priority
                />
            </div>
            <div className="text-center lg:text-left order-1 lg:order-2">
                <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                    EksKa Investment
                </h1>
                <p className="mt-6 text-lg text-foreground/80 md:text-xl max-w-xl mx-auto lg:mx-0">
                    Konsultasi Portofolio Saham Indonesia & Alat Investasi Cerdas
                </p>
                <div className="mt-8">
                    <Button asChild size="lg" className="transition-transform duration-300 hover:scale-105">
                    <a href="https://wa.me/6285709947771" target="_blank" rel="noopener noreferrer">Mulai Konsultasi</a>
                    </Button>
                </div>
            </div>
        </div>
      </div>
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-32 bg-background [mask-image:radial-gradient(ellipse_at_center,white,transparent_60%)]"></div>
    </section>
  );
}
