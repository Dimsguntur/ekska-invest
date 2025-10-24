import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const siteConfig = {
  name: 'EksKa Investment',
  url: 'https://ekskainvestment.com', // Ganti dengan domain Anda jika sudah ada
  description: 'EksKa Investment, bagian dari EksKa Group, menyediakan konsultasi portofolio saham Indonesia, analisis pasar, dan alat investasi cerdas untuk membantu Anda sukses berinvestasi saham.',
  ogImage: 'https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/20250717_1809_Ilustrasi%20Saham%20Indonesia_simple_compose_01k0c14z95f918kpjxhsjke3dp%20(1).png?updatedAt=1761280533693', // Ganti dengan URL gambar utama Anda
  keywords: [
    'investasi', 
    'saham', 
    'EksKa Investment', 
    'EksKa Group', 
    'konsultasi saham', 
    'portofolio saham', 
    'analisis saham', 
    'pasar modal indonesia', 
    'IDX',
    'investasi cerdas',
    'belajar saham'
  ],
};


export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} - Konsultasi Saham & Investasi`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: '/favicon.ico', // Pastikan Anda memiliki file favicon.ico di folder public
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
