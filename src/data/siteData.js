import heroMist from '../assets/hero-bungalow-mist.png';
import sunnyGarden from '../assets/exterior-sunny-garden.png';
import bedroomGreen from '../assets/bedroom-green.png';
import bedroomFamily from '../assets/bedroom-family.png';
import livingLoft from '../assets/living-loft.png';
import livingLounge from '../assets/living-lounge.png';
import diningNight from '../assets/dining-bbq-night.png';
import bathroomModern from '../assets/bathroom-modern.png';

export const BOOKING_COM_URL =
  import.meta.env.VITE_BOOKING_COM_URL || 'https://www.booking.com/';

export const WHATSAPP_NUMBER =
  import.meta.env.VITE_WHATSAPP_NUMBER || '94769918162';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Pebbles Holiday Bungalow! I would like to inquire about availability and rates.'
)}`;

export const HERO_IMAGE = heroMist;

export const HERO_SLIDES = [
  {
    image: heroMist,
    tag: 'Misty Hill-Country Retreat',
    titleLine1: 'Your Perfect Home Away',
    titleHighlight: 'in Bandarawela',
    subtitle: 'Wake up to cool mountain mist, pine-framed views, and peaceful comfort designed for families and groups.'
  },
  {
    image: sunnyGarden,
    tag: 'Private Lawn & Garden',
    titleLine1: 'Breathe Fresh Mountain Air',
    titleHighlight: 'Every Morning',
    subtitle: 'Enjoy sunny garden mornings, open green space for kids, and serene highland skies right outside your door.'
  },
  {
    image: livingLoft,
    tag: 'Spacious Timber Loft',
    titleLine1: 'Gather, Relax & Unwind',
    titleHighlight: 'Together',
    subtitle: 'Unwind in our double-height timber-ceiling living lounge with mezzanine balcony seating and warm hospitality.'
  },
  {
    image: diningNight,
    tag: 'Evening Dining & BBQ',
    titleLine1: 'Unforgettable Nights',
    titleHighlight: 'With Family & Friends',
    subtitle: 'Share candlelit dinners, laughter, and cozy hill-country evenings around our dining table.'
  }
];

export const HIGHLIGHTS = [
  { label: '3 Bedrooms', detail: 'Cozy family & group sleep' },
  { label: '2 Bathrooms', detail: 'Modern & clean fittings' },
  { label: 'Mountain Views', detail: 'Misty Bandarawela hills' },
  { label: 'Free Parking', detail: 'Secure private driveway' },
  { label: 'Equipped Kitchen', detail: 'Cook meals together' }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Misty Mountain Entrance',
    category: 'Exterior & Views',
    caption: 'Stone-built holiday bungalow surrounded by Bandarawela greenery and cool hill-country mist.',
    image: heroMist
  },
  {
    id: 2,
    title: 'Sunny Garden & Lawn',
    category: 'Exterior & Views',
    caption: 'Open green lawn with clear blue skies—perfect for morning tea and kids to play.',
    image: sunnyGarden
  },
  {
    id: 3,
    title: 'Timber Ceiling Loft Lounge',
    category: 'Living & Dining',
    caption: 'Spacious double-height living room with warm wood ceilings and mezzanine balcony seating.',
    image: livingLoft
  },
  {
    id: 4,
    title: 'Sunlit Sitting Room',
    category: 'Living & Dining',
    caption: 'Bright, airy lounge beside wide curtained windows welcoming natural mountain light.',
    image: livingLounge
  },
  {
    id: 5,
    title: 'Peaceful Green Bedroom',
    category: 'Bedrooms',
    caption: 'Calming bedroom with timber flooring, fresh linens, and natural ventilation.',
    image: bedroomGreen
  },
  {
    id: 6,
    title: 'Family Twin Bedroom',
    category: 'Bedrooms',
    caption: 'Generous double-bed arrangement ideal for families and travelling friend groups.',
    image: bedroomFamily
  },
  {
    id: 7,
    title: 'Evening Dining & BBQ',
    category: 'Living & Dining',
    caption: 'Gather around the candlelit table for dinner, laughter, and memorable evenings.',
    image: diningNight
  },
  {
    id: 8,
    title: 'Modern Bathroom',
    category: 'Bathrooms',
    caption: 'Sleek contemporary washbasin and clean black-and-white tiled interior.',
    image: bathroomModern
  }
];

export const ATTRACTIONS = [
  {
    title: 'Bandarawela Town',
    distance: '~10 min drive',
    description: 'Explore local markets, colonial-era charm, bakeries, and the historic railway station.'
  },
  {
    title: 'Ella & Nine Arch Bridge',
    distance: '~30 min drive',
    description: 'Take a scenic day trip to Sri Lanka’s iconic arched bridge, cafes, and mountain trails.'
  },
  {
    title: 'Dowa Rock Temple',
    distance: '~15 min drive',
    description: 'Discover the ancient rock-cut Buddha statue and tranquil heritage caves nearby.'
  },
  {
    title: 'Lipton’s Seat & Tea Estates',
    distance: '~45 min drive',
    description: 'Wake up early for sweeping emerald tea plantation views across the Uva highlands.'
  }
];

export const FALLBACK_REVIEWS = [
  {
    _id: 'rev-1',
    guestName: 'Nuwan & Family',
    location: 'Colombo, Sri Lanka',
    rating: 5,
    stayType: 'Family Stay',
    comment:
      'A truly peaceful home away from home in Bandarawela! The misty morning views, spacious living area, and clean bedrooms made our family weekend unforgettable.'
  },
  {
    _id: 'rev-2',
    guestName: 'Dilshan Perera',
    location: 'Kandy, Sri Lanka',
    rating: 5,
    stayType: 'Group Getaway',
    comment:
      'We stayed with a group of friends and had the best time. Plenty of private parking, comfortable beds, and a great spot for evening dinner.'
  },
  {
    _id: 'rev-3',
    guestName: 'Sarah & Mark',
    location: 'United Kingdom',
    rating: 5,
    stayType: 'Holiday Stay',
    comment:
      'Quiet hill-country atmosphere surrounded by lush greenery. A wonderful base for exploring Bandarawela and taking a day trip to Ella.'
  }
];
