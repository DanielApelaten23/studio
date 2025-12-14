import Image from 'next/image';
import {
  BrainCircuit,
  Database,
  Globe,
  HardDrive,
  Server,
  Shield,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const products = [
  {
    icon: <Server className="h-8 w-8" />,
    title: 'Compute Engine',
    description: 'Scalable virtual machines to run your most demanding workloads.',
    price: 'Starting at $50/mo',
  },
  {
    icon: <Database className="h-8 w-8" />,
    title: 'Managed Databases',
    description: 'Fully managed SQL and NoSQL databases with automated backups.',
    price: 'Starting at $75/mo',
  },
  {
    icon: <HardDrive className="h-8 w-8" />,
    title: 'Cloud Storage',
    description: 'Durable and highly available object storage for all your data needs.',
    price: 'Starting at $0.02/GB',
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: 'Global CDN',
    description: 'Accelerate content delivery to users worldwide with our fast CDN.',
    price: 'Contact for pricing',
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: 'Cyber Security',
    description: 'Advanced threat protection and security analytics for your cloud.',
    price: 'Starting at $100/mo',
  },
  {
    icon: <BrainCircuit className="h-8 w-8" />,
    title: 'AI/ML Platform',
    description: 'Build, train, and deploy machine learning models at scale.',
    price: 'Pay as you go',
  },
];

const testimonials = [
  {
    quote: "CloudLeap has been a game-changer for our infrastructure. Their platform is robust, scalable, and their support is second to none. We've seen a 40% reduction in our operational costs.",
    name: 'Jane Doe',
    title: 'CTO, TechCorp',
    logoId: 'logo-techcorp',
  },
  {
    quote: "The migration to CloudLeap was seamless. Their team provided exceptional support throughout the process. Our application performance has improved by 60% since switching.",
    name: 'John Smith',
    title: 'CEO, Innovate.io',
    logoId: 'logo-innovateio',
  },
  {
    quote: "As an enterprise with complex security needs, CloudLeap's commitment to security and compliance is what sets them apart. We trust them with our most sensitive data.",
    name: 'Emily Johnson',
    title: 'CISO, Quantum Inc.',
    logoId: 'logo-quantuminc',
  },
];


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container grid items-center gap-6 pb-12 pt-16 md:py-24 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Empower Your Enterprise with
              <span className="mt-2 block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Scalable Cloud Infrastructure
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              CloudLeap provides secure, reliable, and high-performance cloud solutions designed to accelerate innovation and drive growth for large-scale businesses.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 transition-all hover:scale-105">
                Request a Consultation
              </Button>
              <Button size="lg" variant="outline" className="transition-all hover:scale-105">
                View Products
              </Button>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-16 lg:py-24 bg-muted/30">
          <div className="container">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Top Products</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A suite of powerful cloud services designed for performance and reliability.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Card key={product.title} className="flex flex-col rounded-xl transition-all hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="flex-row items-center gap-4 pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {product.icon}
                    </div>
                    <CardTitle className="text-xl">{product.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{product.description}</p>
                  </CardContent>
                  <CardFooter>
                    <div className="w-full">
                      <p className="font-semibold">{product.price}</p>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16 lg:py-24">
          <div className="container">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Trusted by Industry Leaders</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Don't just take our word for it. Here's what our customers have to say.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
              {testimonials.map((testimonial) => {
                const logo = PlaceHolderImages.find(p => p.id === testimonial.logoId);
                return (
                  <Card key={testimonial.name} className="flex flex-col justify-between overflow-hidden rounded-xl border-t-4 border-primary bg-muted/30">
                    <CardContent className="pt-8">
                      <p className="italic">"{testimonial.quote}"</p>
                    </CardContent>
                    <CardFooter className="flex items-center gap-4 bg-muted/50 p-4">
                      {logo && (
                        <div className="w-24 flex-shrink-0">
                          <Image
                            src={logo.imageUrl}
                            alt={`${testimonial.title} logo`}
                            width={120}
                            height={40}
                            data-ai-hint={logo.imageHint}
                            className="object-contain"
                          />
                        </div>
                      )}
                      <div className="border-l pl-4">
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/5 py-20">
            <div className="container text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Ready to Elevate Your Business?
                </h2>
                <p className="mt-4 text-lg text-muted-foreground mx-auto max-w-xl">
                    Let our experts help you design the perfect cloud strategy for your enterprise.
                </p>
                <div className="mt-8">
                    <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 transition-all hover:scale-105">
                        Request a Consultation
                    </Button>
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
