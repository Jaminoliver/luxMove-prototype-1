import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { vehicles } from '@/lib/vehicles';
import { VehicleCard } from '@/components/vehicle-card';
import { AiConvoySuggester } from '@/components/ai-convoy-suggester';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-background">
          <div
            className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"
          />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" data-ai-hint="luxury car front" />
          <div className="container relative text-center">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4">
              Luxury, Security, and Peace of Mind.
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
              Your journey, elevated. Book world-class vehicles with optional elite security for unparalleled safety and style.
            </p>
            <Link href="#fleet">
              <Button size="lg">Explore the Fleet</Button>
            </Link>
          </div>
        </section>

        {/* Fleet Browsing Section */}
        <section id="fleet" className="py-16 md:py-24 bg-card/50">
          <div className="container">
            <div className="mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">Our Fleet</h2>
              <p className="text-muted-foreground text-center max-w-xl mx-auto">
                Select from a curated collection of the world's finest automobiles.
              </p>
            </div>
            
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search by model..." className="pl-10" />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                <Button variant="outline">Brand</Button>
                <Button variant="outline">Type</Button>
                <Button variant="outline">Armored</Button>
                <Button variant="outline">Chauffeur</Button>
              </div>
            </div>

            {/* Vehicle Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {vehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>
        
        {/* AI Convoy Suggester Section */}
        <AiConvoySuggester />

      </main>
      <Footer />
    </div>
  );
}
