import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Newspaper, BarChart, Download, Wrench } from 'lucide-react';

const features = [
  {
    icon: Newspaper,
    title: "Konsultasi Portofolio",
    description: "Dapatkan analisis dan saran ahli untuk mengoptimalkan portofolio saham Anda."
  },
  {
    icon: BarChart,
    title: "Update Pasar Harian",
    description: "Tetap terinformasi dengan pembaruan pasar saham Indonesia setiap hari."
  },
  {
    icon: Wrench,
    title: "Alat Investasi Cerdas",
    description: "Gunakan kalkulator dan simulator kami untuk merencanakan investasi Anda."
  },
  {
    icon: Download,
    title: "Insight Eksklusif",
    description: "Unduh laporan outlook mingguan dan bulanan kami untuk wawasan mendalam."
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Tentang Kami
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">
              Platform Investasi Terpercaya Anda
            </h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              EksKa Investment adalah platform Anda untuk konsultasi portofolio saham, update pasar harian, alat investasi canggih, dan insight yang dapat diunduh untuk membantu Anda membuat keputusan investasi yang lebih cerdas.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-4 lg:gap-10 mt-12">
            {features.map((feature, index) => (
                <Card key={index} className="bg-card/80 backdrop-blur-sm border-primary/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="flex flex-col items-center text-center p-6 gap-4">
                        <feature.icon className="h-10 w-10 text-primary"/>
                        <h3 className="text-lg font-bold font-headline">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
