import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 py-16 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Card className="max-w-4xl mx-auto border-primary/20 shadow-lg">
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline text-primary">Kebijakan Privasi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground/80 pt-6">
              <p>
                Selamat datang di Kebijakan Privasi EksKa Investment. Privasi Anda sangat penting bagi kami. Kebijakan ini menjelaskan jenis informasi pribadi yang kami kumpulkan dan bagaimana kami menggunakannya.
              </p>
              <h2 className="text-xl font-semibold font-headline text-primary/90 pt-4">Informasi yang Kami Kumpulkan</h2>
              <p>
                Kami mengumpulkan informasi yang Anda berikan secara langsung kepada kami melalui formulir kontak di situs kami. Informasi ini meliputi:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Nama Anda</li>
                <li>Alamat email Anda</li>
                <li>Pesan atau pertanyaan yang Anda kirimkan</li>
              </ul>
              <h2 className="text-xl font-semibold font-headline text-primary/90 pt-4">Bagaimana Kami Menggunakan Informasi Anda</h2>
              <p>
                Informasi yang kami kumpulkan dari formulir kontak digunakan secara eksklusif untuk tujuan berikut:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Untuk menanggapi pertanyaan atau permintaan konsultasi Anda.</li>
                <li>Untuk berkomunikasi dengan Anda mengenai layanan kami.</li>
                <li>Untuk mengirimkan data Anda ke Google Sheet kami sesuai dengan fungsionalitas yang dijelaskan, yang hanya dapat diakses oleh tim internal kami.</li>
              </ul>
               <h2 className="text-xl font-semibold font-headline text-primary/90 pt-4">Keamanan Data</h2>
                <p>
                    Kami berkomitmen untuk melindungi keamanan informasi Anda. Namun, perlu diingat bahwa tidak ada metode transmisi melalui internet atau metode penyimpanan elektronik yang 100% aman.
                </p>
              <h2 className="text-xl font-semibold font-headline text-primary/90 pt-4">Perubahan pada Kebijakan Ini</h2>
              <p>
                Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Kami akan memberitahu Anda tentang perubahan apa pun dengan memposting kebijakan privasi baru di halaman ini.
              </p>
               <p className="pt-4">
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, silakan hubungi kami melalui email di <a href="mailto:ekspansikarir@gmail.com" className="text-primary hover:underline">ekspansikarir@gmail.com</a>.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
