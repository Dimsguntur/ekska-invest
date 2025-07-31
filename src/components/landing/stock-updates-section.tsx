'use client';

import TradingViewWidget from './trading-view-widget';

export default function StockUpdatesSection() {
  return (
    <section id="updates" className="w-full py-16 md:py-24 lg:py-32 bg-background/70">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Update Harian
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">
              Saham Paling Aktif Hari Ini
            </h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Data saham paling aktif di Bursa Efek Indonesia (IDX) hari ini.
            </p>
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <TradingViewWidget />
        </div>
      </div>
    </section>
  );
}
