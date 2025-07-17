import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

const stocks = [
  { name: 'BBCA', price: '9,800', change: 1.25, volume: '1.2T' },
  { name: 'BBRI', price: '5,500', change: -0.50, volume: '980B' },
  { name: 'TLKM', price: '4,100', change: 2.10, volume: '850B' },
  { name: 'ASII', price: '6,200', change: 0.00, volume: '760B' },
  { name: 'GOTO', price: '52', change: -3.70, volume: '1.5T' },
  { name: 'BMRI', price: '6,150', change: 0.82, volume: '650B' },
];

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
              Pergerakan Pasar Hari Ini
            </h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Data saham teratas di Bursa Efek Indonesia, diperbarui secara real-time. (Data placeholder)
            </p>
          </div>
        </div>
        <Card className="mt-12 max-w-4xl mx-auto shadow-lg border-primary/20">
          <CardHeader>
            <CardTitle>Update Saham Harian</CardTitle>
            <CardDescription>Ringkasan performa saham unggulan.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Saham</TableHead>
                  <TableHead className="text-right">Harga</TableHead>
                  <TableHead className="text-right">Perubahan (%)</TableHead>
                  <TableHead className="text-right">Volume</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stocks.map((stock) => (
                  <TableRow key={stock.name}>
                    <TableCell className="font-medium">{stock.name}</TableCell>
                    <TableCell className="text-right">{stock.price}</TableCell>
                    <TableCell
                      className={cn('text-right font-semibold flex items-center justify-end gap-1', {
                        'text-green-600': stock.change > 0,
                        'text-red-600': stock.change < 0,
                        'text-muted-foreground': stock.change === 0,
                      })}
                    >
                      {stock.change > 0 && <ArrowUp className="h-4 w-4" />}
                      {stock.change < 0 && <ArrowDown className="h-4 w-4" />}
                      {stock.change === 0 && <Minus className="h-4 w-4" />}
                      {stock.change.toFixed(2)}%
                    </TableCell>
                    <TableCell className="text-right">{stock.volume}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
