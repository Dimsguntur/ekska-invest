import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, CalendarDays } from 'lucide-react';
import { outlookData } from '@/lib/data';

// Anda bisa menambahkan data outlook baru di sini
// Cukup salin objek di bawah dan ganti nilainya


export default function OutlookPage() {
  const sortedOutlookData = [...outlookData].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-16 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
             <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
                Arsip Outlook
             </div>
            <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">
              Unduh Analisis & Outlook Saham
            </h1>
            <p className="mt-4 text-foreground/70 md:text-xl">
              Temukan kumpulan analisis pasar, insight mingguan, dan laporan bulanan kami.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mt-12 grid gap-6">
            {sortedOutlookData.map((item, index) => (
              <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300 border-primary/20">
                <CardHeader>
                  <CardTitle className="font-headline text-primary/90">{item.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                    <CalendarDays className="h-4 w-4" />
                    <span>Diunggah: {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                  <Button asChild className="mt-4">
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Unduh PDF
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
             {sortedOutlookData.length === 0 && (
                <p className="text-center text-muted-foreground py-12">Belum ada outlook yang tersedia.</p>
             )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
