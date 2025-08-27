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
    images: ['https://picsum.photos/600/400?random=1', 'https://picsum.photos/600/400?random=2', 'https://picsum.photos/600/400?random=3'],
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
    images: ['https://picsum.photos/600/400?random=4', 'https://picsum.photos/600/400?random=5', 'https://picsum.photos/600/400?random=6'],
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
    images: ['https://picsum.photos/600/400?random=7', 'https://picsum.photos/600/400?random=8', 'https://picsum.photos/600/400?random=9'],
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
    images: ['https://picsum.photos/600/400?random=10', 'https://picsum.photos/600/400?random=11', 'https://picsum.photos/600/400?random=12'],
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
    images: ['https://picsum.photos/600/400?random=13', 'https://picsum.photos/600/400?random=14', 'https://picsum.photos/600/400?random=15'],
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
    images: ['https://picsum.photos/600/400?random=16', 'https://picsum.photos/600/400?random=17', 'https://picsum.photos/600/400?random=18'],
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
