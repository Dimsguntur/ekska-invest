import Link from 'next/link';
import { Facebook, Instagram } from 'lucide-react';

// Custom Discord Icon SVG component
const DiscordIcon = ({ size = 20, className }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.79 0 3.48-.46 4.97-1.29a.99.99 0 0 0 .58-1.54 8 8 0 0 1-1.42-3.87c.8-.43 1.52-.98 2.1-1.63.58-.65 1.05-1.4 1.39-2.23.34-.83.53-1.72.53-2.64 0-4.04-3.27-7.31-7.31-7.31zm-2.25 7.88h1.5v1.5h-1.5v-1.5zm4.5 0h1.5v1.5h-1.5v-1.5z" />
    <path d="M15.97 19.71c-1.49.83-3.18 1.29-4.97 1.29-5.52 0-10-4.48-10-10S6.48 2 12 2c4.04 0 7.31 3.27 7.31 7.31 0 .92-.19 1.81-.53 2.64-.34.83-.81 1.58-1.39 2.23-.58.65-1.3 1.2-2.1 1.63a8.03 8.03 0 0 1 1.42 3.87.99.99 0 0 0 .58 1.54z" fill="currentColor"/>
  </svg>
);


export default function Footer() {

  const getLinkHref = (hash: string) => {
    return `/${hash}`;
  }

  return (
    <footer className="dark bg-background text-foreground">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-bold font-headline text-primary">EksKa Investment</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Alat Investasi Cerdas & Konsultasi Portofolio Saham Indonesia.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground/90">Navigasi</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href={getLinkHref('#home')} className="text-foreground/70 hover:text-primary transition-colors">Home</Link></li>
              <li><Link href={getLinkHref('#updates')} className="text-foreground/70 hover:text-primary transition-colors">Update Harian</Link></li>
              <li><Link href={getLinkHref('#tools')} className="text-foreground/70 hover:text-primary transition-colors">Tools</Link></li>
              <li><Link href={getLinkHref('#contact')} className="text-foreground/70 hover:text-primary transition-colors">Konsultasi</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold text-foreground/90">Legal</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/kebijakan-privasi" className="text-foreground/70 hover:text-primary transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="/syarat-dan-ketentuan" className="text-foreground/70 hover:text-primary transition-colors">Syarat & Ketentuan</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground/90">Hubungi Kami</h4>
            <address className="mt-4 space-y-2 text-sm not-italic text-foreground/70">
              <p>Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan</p>
              <p>Email: <a href="mailto:ekspansikarir@gmail.com" className="hover:text-primary transition-colors">ekspansikarir@gmail.com</a></p>
            </address>
             <div className="flex mt-4 space-x-4">
              <Link href="https://www.facebook.com/profile.php?id=61577945235065" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-foreground/70 hover:text-primary transition-colors"><Facebook size={20} /></Link>
              <Link href="https://www.instagram.com/ekspansikarir/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-foreground/70 hover:text-primary transition-colors"><Instagram size={20} /></Link>
              <Link href="https://discord.gg/njzjScUv" target="_blank" rel="noopener noreferrer" aria-label="Discord" className="text-foreground/70 hover:text-primary transition-colors"><DiscordIcon size={20} /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-foreground/50">
          <p>&copy; {new Date().getFullYear()} EksKa Investment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
