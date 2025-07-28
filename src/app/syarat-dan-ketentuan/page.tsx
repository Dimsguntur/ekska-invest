import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export default function TermsAndConditionsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-16 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Card className="max-w-4xl mx-auto border-primary/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline text-primary">Syarat dan Ketentuan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-foreground/80 pt-6">
              
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="font-bold">Disclaimer Penting</AlertTitle>
                <AlertDescription>
                  Semua informasi, alat, dan data yang disajikan di situs EksKa Investment hanya untuk tujuan edukasi dan informasi. Kami tidak memberikan saran keuangan atau rekomendasi investasi.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <h2 className="text-xl font-semibold font-headline text-primary/90">Tidak Ada Ajakan Jual atau Beli</h2>
                <p>
                  Konten di platform ini, termasuk analisis, kalkulator, dan outlook pasar, tidak boleh ditafsirkan sebagai ajakan, penawaran, atau rekomendasi untuk membeli atau menjual instrumen keuangan apa pun, termasuk saham.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-semibold font-headline text-primary/90">Keputusan Investasi Pribadi</h2>
                <p>
                  Setiap keputusan investasi yang Anda buat adalah tanggung jawab Anda sepenuhnya. Anda harus melakukan riset sendiri (Do Your Own Research - DYOR) dan/atau berkonsultasi dengan penasihat keuangan profesional sebelum membuat keputusan investasi. Kinerja masa lalu tidak menjamin hasil di masa depan.
                </p>
              </div>
              
               <div className="space-y-2">
                <h2 className="text-xl font-semibold font-headline text-primary/90">Risiko Investasi</h2>
                <p>
                  Investasi di pasar modal memiliki risiko, termasuk kemungkinan kehilangan sebagian atau seluruh modal yang diinvestasikan. EksKa Investment tidak bertanggung jawab atas kerugian apa pun yang mungkin timbul dari keputusan investasi yang Anda buat berdasarkan informasi dari situs ini.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-semibold font-headline text-primary/90">Akurasi Informasi</h2>
                <p>
                  Meskipun kami berusaha untuk menyajikan data dan informasi yang akurat, kami tidak menjamin keakuratan, kelengkapan, atau ketepatan waktu dari informasi yang tersedia.
                </p>
              </div>
              
              <p className="pt-4">
                Dengan menggunakan situs ini, Anda setuju dan menerima semua syarat dan ketentuan yang tercantum di halaman ini.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
