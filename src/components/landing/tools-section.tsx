'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowUpCircle, ArrowDownCircle, Banknote, Calendar, TrendingUp, Percent, Calculator, Info } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function ARBCalculator() {
  const [closingPrice, setClosingPrice] = useState('');
  const [results, setResults] = useState<{ araPrice: number; arbPrice: number; araPercent: number; arbPercent: number } | null>(null);

  const calculateAR = () => {
    const price = parseFloat(closingPrice);
    if (isNaN(price) || price <= 0) {
      setResults(null);
      return;
    }

    let araPercent;
    if (price > 200) {
      araPercent = 25;
    } else { // Harga 50 - 200
      araPercent = 35;
    }
    const arbPercent = 15; // Sesuai permintaan, ARB flat 15%

    const araPrice = Math.floor(price * (1 + araPercent / 100));
    const arbPrice = Math.ceil(price * (1 - arbPercent / 100));

    setResults({ araPrice, arbPrice, araPercent, arbPercent });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers
    const value = e.target.value.replace(/[^0-9]/g, '');
    setClosingPrice(value);
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  return (
    <Card className="border-none shadow-none">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Kalkulator ARA & ARB</CardTitle>
        <CardDescription>Hitung potensi kenaikan (ARA) dan penurunan (ARB) maksimum harian saham.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          <div>
            <Label htmlFor="closingPrice" className="flex items-center gap-2"><Calculator className="h-4 w-4 text-primary"/>Harga Penutupan Kemarin (Rp)</Label>
            <Input
              id="closingPrice"
              type="text"
              inputMode="numeric"
              placeholder="Contoh: 1000"
              value={closingPrice}
              onChange={handleInputChange}
            />
          </div>
          <Button onClick={calculateAR} className="w-full">Hitung ARA/ARB</Button>
           <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Disclaimer</AlertTitle>
              <AlertDescription>
                Perhitungan ini berdasarkan aturan umum ARA (25%/35%) dan ARB flat 15%. Aturan dapat berubah sewaktu-waktu.
              </AlertDescription>
            </Alert>
        </div>
        <div className="flex flex-col gap-4">
            {results ? (
                <>
                 <Card className="bg-green-100 dark:bg-green-900/30 border-green-500/50">
                    <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                        <ArrowUpCircle className="h-8 w-8 text-green-600"/>
                        <div>
                            <CardTitle className="text-base font-semibold text-green-700 dark:text-green-400">Harga ARA (+{results.araPercent}%)</CardTitle>
                            <p className="text-2xl font-bold text-green-800 dark:text-green-300">{formatCurrency(results.araPrice)}</p>
                        </div>
                    </CardHeader>
                 </Card>
                 <Card className="bg-red-100 dark:bg-red-900/30 border-red-500/50">
                    <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                        <ArrowDownCircle className="h-8 w-8 text-red-600"/>
                         <div>
                            <CardTitle className="text-base font-semibold text-red-700 dark:text-red-400">Harga ARB (-{results.arbPercent}%)</CardTitle>
                            <p className="text-2xl font-bold text-red-800 dark:text-red-300">{formatCurrency(results.arbPrice)}</p>
                        </div>
                    </CardHeader>
                 </Card>
                </>
            ) : (
                <div className="flex items-center justify-center h-full min-h-[160px] bg-muted/50 rounded-lg">
                    <p className="text-center text-muted-foreground p-4">Masukkan harga penutupan dan klik hitung untuk melihat hasil.</p>
                </div>
            )}
        </div>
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
                        <RechartsTooltip content={<ChartTooltipContent nameKey="stock" hideLabel />} />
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
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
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
        <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2">
                <Image 
                    src="https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/20250717_1809_Ilustrasi%20Saham%20Indonesia_simple_compose_01k0c14z95f918kpjxhsjke3dp.png?updatedAt=1752751022034"
                    alt="Ilustrasi Saham Indonesia"
                    width={800}
                    height={800}
                    className="rounded-lg object-cover"
                    data-ai-hint="stock market illustration"
                />
            </div>
            <div className="lg:col-span-3">
                <Card className="shadow-lg border-primary/20">
                    <Tabs defaultValue="ara-arb" className="w-full" orientation="vertical">
                    <TabsList className="grid w-full grid-cols-3 md:grid-cols-3 lg:grid-cols-1 lg:w-48 h-auto">
                        <TabsTrigger value="ara-arb" className="text-xs sm:text-sm">Kalkulator ARA/ARB</TabsTrigger>
                        <TabsTrigger value="compounding" className="text-xs sm:text-sm">Kalkulator Compounding</TabsTrigger>
                        <TabsTrigger value="portfolio" className="text-xs sm:text-sm">Kalkulator Portofolio</TabsTrigger>
                    </TabsList>
                    <TabsContent value="ara-arb" className="mt-0 lg:ml-4">
                        <ARBCalculator />
                    </TabsContent>
                    <TabsContent value="compounding" className="mt-0 lg:ml-4">
                        <CompoundingCalculator />
                    </TabsContent>
                    <TabsContent value="portfolio" className="mt-0 lg:ml-4">
                        <PortfolioCalculator />
                    </TabsContent>
                    </Tabs>
                </Card>
            </div>
        </div>
      </div>
    </section>
  );
}

    