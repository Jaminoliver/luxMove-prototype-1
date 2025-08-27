import type { Vehicle } from '@/lib/vehicles';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Shield, UserCheck } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <Link href={`/fleet/${vehicle.id}`} className="group block h-full">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <CardHeader className="p-0 relative">
          <Image
            src={vehicle.images[0]}
            alt={vehicle.name}
            width={600}
            height={400}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="luxury car interior"
          />
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-xl mb-2">{vehicle.name}</CardTitle>
          <div className="flex flex-wrap gap-2 mb-4">
            {vehicle.hasChauffeur && <Badge variant="secondary"><UserCheck className="w-3 h-3 mr-1"/>Chauffeur</Badge>}
            {vehicle.isArmored && <Badge variant="destructive"><Shield className="w-3 h-3 mr-1"/>Armored</Badge>}
            <Badge variant="outline">{vehicle.type}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">{vehicle.highlights.slice(0, 2).join(' • ')}</p>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center mt-auto">
          <div>
            <span className="text-2xl font-bold font-headline">${vehicle.pricePerDay.toLocaleString()}</span>
            <span className="text-muted-foreground text-sm">/day</span>
          </div>
          <div className="transform transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight className="h-5 w-5 text-primary" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
