'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { submitContactForm, type ContactFormState } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Mail, MessageSquare, User } from 'lucide-react';

const initialState: ContactFormState = {
  message: '',
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Mengirim...' : 'Kirim Pertanyaan'}
    </Button>
  );
}

export default function ContactSection() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Pesan Terkirim!',
        description: state.message,
      });
      // Consider resetting the form here
    } else if (state.message && state.errors) {
       toast({
        title: 'Oops! Ada kesalahan.',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <section id="contact" className="w-full py-16 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-4">
                 <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    Hubungi Kami
                 </div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">
                    Mulai Konsultasi Anda
                </h2>
                <p className="max-w-[600px] text-foreground/70 md:text-xl/relaxed">
                    Punya pertanyaan atau ingin memulai konsultasi portofolio Anda? Tim kami siap membantu. Isi formulir di samping dan kami akan segera menghubungi Anda.
                </p>
            </div>
            <Card className="w-full max-w-md shadow-lg border-primary/20">
                <CardHeader>
                    <CardTitle>Formulir Kontak</CardTitle>
                    <CardDescription>Kirimkan pertanyaan Anda dan kami akan merespons secepatnya.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="flex items-center gap-2"><User className="h-4 w-4 text-primary"/>Nama</Label>
                            <Input id="name" name="name" placeholder="Nama Lengkap Anda" required />
                             {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="email" className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary"/>Email</Label>
                            <Input id="email" name="email" type="email" placeholder="email@anda.com" required />
                             {state.errors?.email && <p className="text-sm font-medium text-destructive">{state.errors.email[0]}</p>}
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="message" className="flex items-center gap-2"><MessageSquare className="h-4 w-4 text-primary"/>Pesan</Label>
                            <Textarea id="message" name="message" placeholder="Tuliskan pertanyaan Anda di sini..." required />
                             {state.errors?.message && <p className="text-sm font-medium text-destructive">{state.errors.message[0]}</p>}
                        </div>
                        <SubmitButton />
                    </form>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
