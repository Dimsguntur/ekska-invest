import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, CalendarDays } from 'lucide-react';

// Anda bisa menambahkan data outlook baru di sini
// Cukup salin objek di bawah dan ganti nilainya
const outlookData = [
  {
    title: 'Outlook Saham JPFA - PT Japfa Comfeed Indonesia Tbk.',
    date: '23 Oktober 2025',
    url: 'https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/OUTLOOK%20SAHAM%20JPFA.pdf',
    description: 'Analisis outlook untuk saham JPFA (PT Japfa Comfeed Indonesia Tbk.).'
  },
  {
    title: 'Outlook Saham NCKL - Trimegah Bangun Persada Tbk.',
    date: '02 Agustus 2025',
    url: 'https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/OUTLOOK%20SAHAM%20NCKL.pdf?updatedAt=1754135612294',
    description: 'Analisis outlook untuk saham NCKL (Trimegah Bangun Persada Tbk.).'
  },
  {
    title: 'Analisis Outlook Saham Mingguan',
    date: '28 Juli 2025',
    url: 'https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/OUTLOOK%20SAHAM%2028072025.pdf?updatedAt=1753694144552',
    description: 'Analisis mendalam mengenai prospek pasar saham untuk minggu ini, mencakup saham-saham potensial dan sentimen pasar.'
  },
  // Contoh:
  // {
  //   title: 'Analisis Bulanan Saham Teknologi',
  //   date: '1 Agustus 2025',
  //   url: 'LINK_PDF_ANDA_DI_SINI',
  //   description: 'Fokus pada sektor teknologi, menyoroti peluang dan risiko di saham-saham terkait.'
  // },
];

export default function OutlookPage() {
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
            {outlookData.map((item, index) => (
              <Card key={index} className="shadow-md hover:shadow-lg transition-shadow duration-300 border-primary/20">
                <CardHeader>
                  <CardTitle className="font-headline text-primary/90">{item.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                    <CalendarDays className="h-4 w-4" />
                    <span>Diunggah: {item.date}</span>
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
             {outlookData.length === 0 && (
                <p className="text-center text-muted-foreground py-12">Belum ada outlook yang tersedia.</p>
             )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
