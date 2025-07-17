'use client';

import { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowUpCircle, ArrowDownCircle, Banknote, Calendar, TrendingUp, Percent } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

function ARBSystem() {
  return (
    <Card className="border-none shadow-none">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Sistem ARA / ARB Saham</CardTitle>
        <CardDescription>Memahami Auto Rejection Atas (ARA) dan Auto Rejection Bawah (ARB).</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-semibold">Apa itu Auto Rejection Atas (ARA)?</AccordionTrigger>
            <AccordionContent className="space-y-4">
              <p>
                ARA adalah batas maksimum kenaikan harga saham dalam satu hari perdagangan yang ditetapkan oleh Bursa Efek Indonesia (BEI) untuk menjaga stabilitas pasar. Jika harga saham mencapai batas ini, sistem akan menolak order beli di atas harga ARA.
              </p>
              <div className="flex items-center gap-4 p-4 rounded-lg bg-green-100 text-green-800">
                <ArrowUpCircle className="h-10 w-10 text-green-600" />
                <div>
                  <h4 className="font-bold">Indikator ARA</h4>
                  <p>Harga saham melonjak tajam dan menyentuh batas atas yang diizinkan.</p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="font-semibold">Apa itu Auto Rejection Bawah (ARB)?</AccordionTrigger>
            <AccordionContent className="space-y-4">
              <p>
                ARB adalah batas maksimum penurunan harga saham dalam satu hari. Ini mencegah kepanikan jual dan penurunan harga yang drastis. Jika harga saham mencapai batas ini, sistem akan menolak order jual di bawah harga ARB.
              </p>
               <div className="flex items-center gap-4 p-4 rounded-lg bg-red-100 text-red-800">
                <ArrowDownCircle className="h-10 w-10 text-red-600" />
                <div>
                  <h4 className="font-bold">Indikator ARB</h4>
                  <p>Harga saham anjlok tajam dan menyentuh batas bawah yang diizinkan.</p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}

function CompoundingCalculator() {
    const [initial, setInitial] = useState(1000000);
    const [monthly, setMonthly] = useState(500000);
    const [rate, setRate] = useState(10);
    const [years, setYears] = useState(10);
    const [result, setResult] = useState(0);
    const [hasCalculated, setHasCalculated] = useState(false);

    const calculateCompound = () => {
        let total = parseFloat(initial.toString());
        const monthlyContribution = parseFloat(monthly.toString());
        const monthlyRate = parseFloat(rate.toString()) / 100 / 12;
        const totalMonths = parseInt(years.toString()) * 12;

        for (let i = 0; i < totalMonths; i++) {
            total = (total + monthlyContribution) * (1 + monthlyRate);
        }
        setResult(total);
        setHasCalculated(true);
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
    }

  return (
    <Card className="border-none shadow-none">
       <CardHeader>
        <CardTitle className="font-headline text-2xl">Kalkulator Compounding Saham</CardTitle>
        <CardDescription>Proyeksikan pertumbuhan investasi Anda dari waktu ke waktu dengan efek compounding.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="initial" className="flex items-center gap-2"><Banknote className="h-4 w-4 text-primary"/>Investasi Awal (IDR)</Label>
                <Input id="initial" type="number" value={initial} onChange={e => setInitial(Number(e.target.value))} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="monthly" className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary"/>Setoran Bulanan (IDR)</Label>
                <Input id="monthly" type="number" value={monthly} onChange={e => setMonthly(Number(e.target.value))} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="rate" className="flex items-center gap-2"><Percent className="h-4 w-4 text-primary"/>Estimasi Return Tahunan (%)</Label>
                <Input id="rate" type="number" value={rate} onChange={e => setRate(Number(e.target.value))} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="years" className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary"/>Jangka Waktu (Tahun)</Label>
                <Input id="years" type="number" value={years} onChange={e => setYears(Number(e.target.value))} />
            </div>
            <Button onClick={calculateCompound} className="w-full">Hitung</Button>
        </div>
        <div className="flex items-center justify-center">
            <Card className="w-full h-full flex flex-col items-center justify-center bg-primary/10 p-6 text-center">
                 <CardTitle className="text-xl font-headline text-primary">Hasil Proyeksi</CardTitle>
                 {hasCalculated ? (
                    <p className="text-4xl font-bold text-primary mt-4">{formatCurrency(result)}</p>
                 ) : (
                    <p className="text-muted-foreground mt-4">Masukkan data dan klik hitung untuk melihat proyeksi.</p>
                 )}
            </Card>
        </div>
      </CardContent>
    </Card>
  );
}

const initialPortfolioData = [
  { stock: 'BBCA', value: 40, fill: 'var(--color-chart-1)' },
  { stock: 'BBRI', value: 30, fill: 'var(--color-chart-2)' },
  { stock: 'TLKM', value: 15, fill: 'var(--color-chart-3)' },
  { stock: 'ASII', value: 10, fill: 'var(--color-chart-4)' },
  { stock: 'GOTO', value: 5, fill: 'var(--color-chart-5)' },
];

const chartConfig = {
  value: { label: 'Alokasi' },
  BBCA: { label: 'BBCA', color: 'hsl(var(--chart-1))' },
  BBRI: { label: 'BBRI', color: 'hsl(var(--chart-2))' },
  TLKM: { label: 'TLKM', color: 'hsl(var(--chart-3))' },
  ASII: { label: 'ASII', color: 'hsl(var(--chart-4))' },
  GOTO: { label: 'GOTO', color: 'hsl(var(--chart-5))' },
} satisfies ChartConfig;

function PortfolioCalculator() {
    const [portfolio, setPortfolio] = useState(initialPortfolioData);

    const handleSliderChange = (index: number, newValue: number) => {
        const newPortfolio = [...portfolio];
        newPortfolio[index].value = newValue;
        setPortfolio(newPortfolio);
    }

    const totalValue = useMemo(() => portfolio.reduce((acc, item) => acc + item.value, 0), [portfolio]);

  return (
     <Card className="border-none shadow-none">
       <CardHeader>
        <CardTitle className="font-headline text-2xl">Kalkulator Portofolio Saham</CardTitle>
        <CardDescription>Simulasikan dan kelola alokasi saham dalam portofolio Anda.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 items-center">
        <div>
           <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
                <ResponsiveContainer>
                    <PieChart>
                        <Tooltip content={<ChartTooltipContent nameKey="stock" hideLabel />} />
                        <Pie data={portfolio} dataKey="value" nameKey="stock" cx="50%" cy="50%" outerRadius={100} labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                            const RADIAN = Math.PI / 180;
                            const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                            const x = cx + radius * Math.cos(-midAngle * RADIAN);
                            const y = cy + radius * Math.sin(-midAngle * RADIAN);
                            return (
                                <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central">
                                    {`${(percent * 100).toFixed(0)}%`}
                                </text>
                            );
                        }}>
                        {portfolio.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                        </Pie>
                         <Legend content={({ payload }) => {
                            return (
                                <ul className="flex flex-wrap gap-x-4 gap-y-2 justify-center mt-4">
                                {payload?.map((entry, index) => (
                                    <li key={`item-${index}`} className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }}/>
                                        <span className="text-sm text-muted-foreground">{entry.value}</span>
                                    </li>
                                ))}
                                </ul>
                            )
                            }}/>
                    </PieChart>
                </ResponsiveContainer>
            </ChartContainer>
        </div>
        <div className="space-y-4">
            <h4 className="font-semibold text-center md:text-left">Atur Alokasi Portofolio (Total: {totalValue}%)</h4>
            {portfolio.map((item, index) => (
                <div key={item.stock} className="space-y-2">
                    <div className="flex justify-between">
                        <Label htmlFor={item.stock}>{item.stock}</Label>
                        <span className="text-sm font-medium" style={{color: item.fill}}>{item.value}%</span>
                    </div>
                    <Slider id={item.stock} value={[item.value]} onValueChange={(val) => handleSliderChange(index, val[0])} max={100} step={1} />
                </div>
            ))}
             <p className="text-xs text-center text-muted-foreground">Catatan: Total persentase bisa lebih dari 100% untuk tujuan simulasi.</p>
        </div>
      </CardContent>
    </Card>
  );
}


export default function ToolsSection() {
  return (
    <section id="tools" className="w-full py-16 md:py-24 lg:py-32 bg-background/70">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Alat Investasi
            </div>
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">
              Perangkat Cerdas untuk Investor
            </h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Gunakan alat kami untuk mendapatkan pemahaman yang lebih baik tentang pasar dan merencanakan masa depan keuangan Anda.
            </p>
          </div>
        </div>
        <Card className="mt-12 max-w-6xl mx-auto shadow-lg border-primary/20">
            <Tabs defaultValue="ara-arb" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
                <TabsTrigger value="ara-arb">Sistem ARA/ARB</TabsTrigger>
                <TabsTrigger value="compounding">Kalkulator Compounding</TabsTrigger>
                <TabsTrigger value="portfolio">Kalkulator Portofolio</TabsTrigger>
            </TabsList>
            <TabsContent value="ara-arb">
                <ARBSystem />
            </TabsContent>
            <TabsContent value="compounding">
                <CompoundingCalculator />
            </TabsContent>
            <TabsContent value="portfolio">
                <PortfolioCalculator />
            </TabsContent>
            </Tabs>
        </Card>
      </div>
    </section>
  );
}
