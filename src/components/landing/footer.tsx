import Link from 'next/link';
import { Facebook, Instagram } from 'lucide-react';

// Custom Discord Icon SVG component
const DiscordIcon = ({ size = 20, className }: { size?: number, className?: string }) => (
    <svg
        className={className}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M19.54 0c1.356 0 2.46 1.104 2.46 2.472v16.14c0 1.368-1.104 2.472-2.46 2.472H4.46C3.104 21.084 2 19.98 2 18.612V2.472C2 1.104 3.104 0 4.46 0h15.08zm-5.076 12.336c-.528.432-1.056.816-1.536 1.152a.72.72 0 01-.864 0c-1.104-.672-2.16-1.392-3.12-2.16-.048-.048-.096-.096-.144-.144a.624.624 0 010-.864c.48-.432 1.008-.864 1.536-1.248.048-.048.096-.096.144-.144a.624.624 0 01.864 0c1.056.72 2.112 1.44 3.12 2.208.048.048.096.096.144.144a.624.624 0 010 .864zm-5.28-4.512a1.68 1.68 0 00-1.68 1.68v.048a1.68 1.68 0 001.68 1.68h.048a1.68 1.68 0 001.68-1.68v-.048a1.68 1.68 0 00-1.68-1.68h-.048zm6.384 0a1.68 1.68 0 00-1.68 1.68v.048a1.68 1.68 0 001.68 1.68h.048a1.68 1.68 0 001.68-1.68v-.048a1.68 1.68 0 00-1.68-1.68h-.048z" />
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
