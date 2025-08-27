
export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  type: 'Sedan' | 'SUV' | 'Van' | 'Sports';
  pricePerDay: number;
  highlights: string[];
  isArmored: boolean;
  hasChauffeur: boolean;
  images: string[];
  specs: { label: string; value: string }[];
  reviews: { author: string; rating: number; comment: string }[];
  about: string;
}

export const vehicles: Vehicle[] = [
  {
    id: 'mercedes-s-class-1',
    name: 'Mercedes-Benz S-Class',
    brand: 'Mercedes-Benz',
    type: 'Sedan',
    pricePerDay: 850,
    highlights: ['Ambient Lighting', 'Air-Balance Package', 'Magic Body Control'],
    isArmored: false,
    hasChauffeur: true,
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1628525257916-434388335470?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1590369145248-02862e337142?q=80&w=800&h=600&fit=crop',
    ],
    specs: [
      { label: 'Engine', value: '3.0L V6 Turbo' },
      { label: 'Horsepower', value: '362 hp' },
      { label: 'Seats', value: '4' },
    ],
    reviews: [
      { author: 'John D.', rating: 5, comment: 'Incredible luxury and comfort. The chauffeur was very professional.' },
    ],
    about: 'The S-Class is the flagship model for Mercedes-Benz, representing the pinnacle of luxury, innovation, and performance. It sets the standard for first-class chauffeur-driven experiences.'
  },
  {
    id: 'range-rover-vogue-1',
    name: 'Range Rover Vogue',
    brand: 'Land Rover',
    type: 'SUV',
    pricePerDay: 950,
    highlights: ['Pixel LED headlights', 'Meridian™ Sound System', 'Panoramic Roof'],
    isArmored: true,
    hasChauffeur: true,
    images: [
      'https://images.unsplash.com/photo-1580273916550-4284d72d2482?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1605634591461-1008ce1d389a?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1616421233882-14a7131804b5?q=80&w=800&h=600&fit=crop',
    ],
    specs: [
      { label: 'Engine', value: '5.0L V8 Supercharged' },
      { label: 'Horsepower', value: '518 hp' },
      { label: 'Seats', value: '5' },
    ],
    reviews: [
      { author: 'Jane S.', rating: 5, comment: 'Felt completely safe and powerful on the road. The armored feature is a plus.' },
    ],
    about: 'A compelling blend of refinement, capability and all-terrain performance. The Range Rover is the ultimate luxury SUV, making every journey a treasured experience.'
  },
  {
    id: 'cadillac-escalade-1',
    name: 'Cadillac Escalade',
    brand: 'Cadillac',
    type: 'SUV',
    pricePerDay: 900,
    highlights: ['OLED Display', 'AKG Studio Sound System', 'Super Cruise™'],
    isArmored: false,
    hasChauffeur: true,
    images: [
      'https://images.unsplash.com/photo-1629450640484-add50a2e3796?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1626510468923-286873c3b0b7?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1626510468846-5ac2b426034e?q=80&w=800&h=600&fit=crop'
    ],
    specs: [
      { label: 'Engine', value: '6.2L V8' },
      { label: 'Horsepower', value: '420 hp' },
      { label: 'Seats', value: '7' },
    ],
    reviews: [
      { author: 'Mike T.', rating: 4, comment: 'Massive presence and very spacious. Perfect for a small group.' },
    ],
    about: 'The Escalade has a commanding presence and a cabin crafted for comfort and convenience. A bold icon of success, it announces your arrival.'
  },
  {
    id: 'rolls-royce-phantom-1',
    name: 'Rolls-Royce Phantom',
    brand: 'Rolls-Royce',
    type: 'Sedan',
    pricePerDay: 2500,
    highlights: ['Starlight Headliner', 'Champagne Cooler', 'The Gallery Dashboard'],
    isArmored: false,
    hasChauffeur: true,
    images: [
      'https://images.unsplash.com/photo-1601288496920-b46c26886ecd?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517522532986-53aca5413f98?q=80&w=800&h=600&fit=crop',
    ],
    specs: [
      { label: 'Engine', value: '6.75L V12' },
      { label: 'Horsepower', value: '563 hp' },
      { label: 'Seats', value: '4' },
    ],
    reviews: [
      { author: 'Chioma A.', rating: 5, comment: 'The epitome of luxury. Nothing else compares. Worth every penny.' },
    ],
    about: 'The Phantom is a sanctuary of tranquility, a moving masterpiece that cocoons its occupants from the outside world. It is the signature Rolls-Royce, a motor car that redefines the pinnacle of luxury.'
  },
  {
    id: 'mercedes-sprinter-1',
    name: 'Mercedes-Benz Sprinter',
    brand: 'Mercedes-Benz',
    type: 'Van',
    pricePerDay: 700,
    highlights: ['Custom Interior', 'Onboard Wi-Fi', 'Reclining Captain Chairs'],
    isArmored: true,
    hasChauffeur: true,
    images: [
      'https://images.unsplash.com/photo-1599949335605-591a1c36383a?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1631899924976-483a78f23023?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1599949335804-d47f9996d790?q=80&w=800&h=600&fit=crop'
    ],
    specs: [
      { label: 'Engine', value: '3.0L V6 Diesel' },
      { label: 'Horsepower', value: '188 hp' },
      { label: 'Seats', value: '8-10' },
    ],
    reviews: [
      { author: 'Corporate Events Inc.', rating: 5, comment: 'Our go-to for executive team transport. Discreet and professional.' },
    ],
    about: 'The Sprinter van, customized for luxury group travel, offers space, comfort, and security without compromise. Ideal for corporate outings and group delegations.'
  },
  {
    id: 'bmw-7-series-1',
    name: 'BMW 7 Series',
    brand: 'BMW',
    type: 'Sedan',
    pricePerDay: 800,
    highlights: ['Panoramic Sky Lounge', 'Bowers & Wilkins Sound', 'Executive Lounge Seating'],
    isArmored: false,
    hasChauffeur: true,
    images: [
      'https://images.unsplash.com/photo-1592837985439-3359c2bce564?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1612780654881-b51959b8c067?q=80&w=800&h=600&fit=crop'
    ],
    specs: [
      { label: 'Engine', value: '4.4L V8 Twin-Turbo' },
      { label: 'Horsepower', value: '523 hp' },
      { label: 'Seats', value: '4' },
    ],
    reviews: [
      { author: 'David L.', rating: 5, comment: 'A perfect blend of sporty driving dynamics and serene luxury.' },
    ],
    about: 'The BMW 7 Series strikes a balance between driving pleasure and opulent comfort, a true statement of modern luxury for those who drive the world.'
  },
];
