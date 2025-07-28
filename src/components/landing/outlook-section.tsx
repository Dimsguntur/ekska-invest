import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function OutlookSection() {
  // Anda bisa mengganti link ini setiap hari sesuai dengan file PDF terbaru dari Google Drive Anda.
  // Pastikan link tersebut adalah link langsung untuk mengunduh (direct download link).
  const dailyPdfLink = "https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/OUTLOOK%20SAHAM%2028072025.pdf?updatedAt=1753694144552";

  return (
    <section id="outlook" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <Card className="w-full max-w-6xl mx-auto overflow-hidden border-primary/20 shadow-lg">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="space-y-4">
                 <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    Outlook Saham
                 </div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl text-primary">
                  Dapatkan Insight Mingguan & Bulanan
                </h2>
                <p className="text-foreground/70">
                  Unduh laporan outlook saham kami untuk mendapatkan analisis mendalam, tren pasar, dan rekomendasi ahli. Bekali diri Anda dengan pengetahuan untuk membuat keputusan investasi yang lebih baik.
                </p>
                <div className="pt-4">
                  <Button asChild size="lg" className="transition-transform duration-300 hover:scale-105">
                    <a href={dailyPdfLink} target="_blank" rel="noopener noreferrer">
                      <DownloadCloud className="mr-2 h-5 w-5" />
                      Unduh Outlook PDF
                    </a>
                  </Button>
                </div>
              </div>
            </div>
             <div className="relative h-64 md:h-auto">
                <Image
                  src="https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/20250717_1857_Investasi%20Saham%20Indonesia%203D_simple_compose_01k0c3t81ce0j9ts1nrqqr36ev.png?updatedAt=1752753524821"
                  alt="Stock Market Analysis"
                  width={600}
                  height={400}
                  className="transition-transform duration-500 hover:scale-105 object-cover w-full h-full"
                  data-ai-hint="stock market chart"
                />
             </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
