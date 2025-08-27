import { vehicles } from '@/lib/vehicles';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Shield, Star, UserCheck } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import Link from 'next/link';

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = vehicles.find(v => v.id === params.id);

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image Gallery */}
            <div>
              <Carousel className="w-full">
                <CarouselContent>
                  {vehicle.images.map((src, index) => (
                    <CarouselItem key={index}>
                      <Card className="overflow-hidden rounded-lg">
                        <Image
                          src={src}
                          alt={`${vehicle.name} - view ${index + 1}`}
                          width={800}
                          height={600}
                          className="w-full h-auto object-cover aspect-[4/3]"
                          data-ai-hint="luxury car side"
                        />
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            </div>

            {/* Vehicle Info & Booking */}
            <div>
              <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">{vehicle.name}</h1>
              <div className="flex flex-wrap gap-2 mb-6">
                {vehicle.hasChauffeur && <Badge variant="secondary"><UserCheck className="w-3 h-3 mr-1" /> Chauffeur Included</Badge>}
                {vehicle.isArmored && <Badge variant="destructive"><Shield className="w-3 h-3 mr-1" /> Armored</Badge>}
                <Badge variant="outline">{vehicle.type}</Badge>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-bold font-headline">${vehicle.pricePerDay.toLocaleString()}</span>
                <span className="text-muted-foreground text-lg">/day</span>
              </div>

              <Tabs defaultValue="about" className="w-full mb-8">
                <TabsList>
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="specs">Specifications</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>
                <TabsContent value="about" className="mt-4 text-muted-foreground prose prose-invert">
                  <p>{vehicle.about}</p>
                </TabsContent>
                <TabsContent value="specs" className="mt-4">
                  <ul className="space-y-2">
                    {vehicle.specs.map(spec => (
                      <li key={spec.label} className="flex justify-between border-b border-border/50 pb-2">
                        <span className="text-muted-foreground">{spec.label}</span>
                        <span className="font-semibold">{spec.value}</span>
                      </li>
                    ))}
                  </ul>
                </TabsContent>
                <TabsContent value="reviews" className="mt-4">
                  {vehicle.reviews.map((review, i) => (
                    <div key={i} className="border-b border-border/50 pb-4 mb-4 last:border-b-0 last:mb-0">
                      <div className="flex items-center mb-1">
                        <p className="font-semibold mr-2">{review.author}</p>
                        <div className="flex text-yellow-400">
                          {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                          {[...Array(5 - review.rating)].map((_, i) => <Star key={i} className="w-4 h-4" />)}
                        </div>
                      </div>
                      <p className="text-muted-foreground italic">"{review.comment}"</p>
                    </div>
                  ))}
                   {vehicle.reviews.length === 0 && <p className="text-muted-foreground">No reviews yet.</p>}
                </TabsContent>
              </Tabs>

              {/* Addons and Booking */}
              <Card>
                <CardHeader>
                  <CardTitle>Booking Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Here would be date pickers, duration, etc. */}
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                        <label htmlFor="armed-escort" className="font-medium">Armed Escort</label>
                        <Switch id="armed-escort" />
                    </div>
                    <Link href="/#ai-suggester">
                        <Button variant="outline" className="w-full">
                            Build a Convoy
                        </Button>
                    </Link>
                    <Button size="lg" className="w-full">Book Now</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
