import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { ArrowRight, Carrot, LineChart, ShoppingCart } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <Carrot className="h-10 w-10 text-primary" />,
      title: 'Direct From Farm',
      description: 'Discover and purchase fresh produce directly from local farmers, ensuring quality and freshness.',
    },
    {
      icon: <ShoppingCart className="h-10 w-10 text-primary" />,
      title: 'Seamless Ordering',
      description: 'Easily place orders, track their status, and manage your purchases all in one place.',
    },
    {
      icon: <LineChart className="h-10 w-10 text-primary" />,
      title: 'Market Insights',
      description: 'Leverage AI-powered market trends to make informed decisions, whether you are buying or selling.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Logo />
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/register">
                Sign Up <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative h-[60vh] min-h-[500px] w-full">
          <Image
            src="https://picsum.photos/1920/1080"
            alt="A beautiful farm landscape"
            fill
            className="object-cover"
            priority
            data-ai-hint="farm landscape"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl fade-in">
              Freshness from Farm to Table
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-primary-foreground/90 fade-in" style={{ animationDelay: '0.2s' }}>
              HarvestLink connects you directly with local farmers, bringing you fresh, high-quality produce while supporting local agriculture.
            </p>
            <div className="mt-10 flex items-center gap-4 fade-in" style={{ animationDelay: '0.4s' }}>
              <Button size="lg" asChild>
                <Link href="/register">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/dashboard/market">Browse Produce</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="container py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose HarvestLink?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We empower both farmers and consumers with a modern, efficient, and transparent marketplace.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, i) => (
              <Card key={feature.title} className="fade-in" style={{ animationDelay: `${0.2 * (i + 1)}s` }}>
                <CardHeader className="items-center">
                  {feature.icon}
                  <CardTitle className="mt-4 text-center">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-secondary py-16 sm:py-24">
          <div className="container mx-auto flex flex-col items-center justify-center text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to join the revolution?</h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Whether you're a farmer looking to expand your market or a buyer seeking fresh produce, HarvestLink is for you.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/register">
                Create Your Account Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
          <div className="flex items-center gap-2">
            <Logo />
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} HarvestLink. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
