import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function OutlookSection() {
  // Anda bisa mengganti link ini setiap hari sesuai dengan file PDF terbaru dari Google Drive Anda.
  // Pastikan link tersebut adalah link langsung untuk mengunduh (direct download link).
  const dailyPdfLink = "https://your-google-drive-link-here.pdf";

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
                    <a href={dailyPdfLink} target="_blank" rel="noopener noreferrer" download>
                      <DownloadCloud className="mr-2 h-5 w-5" />
                      Unduh Outlook PDF
                    </a>
                  </Button>
                </div>
              </div>
            </div>
             <div className="relative h-64 md:h-auto">
                <Image
                  src="https://placehold.co/600x400.png"
                  alt="Stock Market Analysis"
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-500 hover:scale-105"
                  data-ai-hint="stock market chart"
                />
             </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
