export type RoomCategory = 'all' | 'ac' | 'non-ac';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
}

export interface RoomOption {
  id: string;
  title: string;
  category: Exclude<RoomCategory, 'all'>;
  badgeLabel: string;
  bedsLabel: string;
  comfortLabel: string;
  image: string;
  imageAlt: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  phoneLink?: string;
  iconName: 'snowflake' | 'utensils' | 'sun' | 'building' | 'parking' | 'trees' | 'mapPin' | 'phone';
}

export interface ServiceReason {
  id: string;
  title: string;
  description: string;
  fullWidth?: boolean;
  iconName: 'sparkles' | 'sun' | 'book' | 'home' | 'utensils' | 'users' | 'mapPin';
}

export interface GuestReview {
  id: string;
  quote: string;
  authorLabel: string;
  rating: number;
}

export interface NearbySpot {
  name: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  span?: 'wide' | 'standard';
  objectPosition?: 'center' | 'top';
}

export const ASHRAM_INFO = {
  name: 'Fogla Ashram',
  locationTag: 'VRINDAVAN',
  devanagariGreeting: 'श्री वृन्दावन धाम',
  established: '1978',
  totalRooms: '100+ Peaceful Rooms',
  addressLine1: 'Road, Raman Reiti, Vrindavan,',
  addressLine2: 'Mathura, Uttar Pradesh 281121',
  fullAddress: 'Road, Raman Reiti, Vrindavan, Mathura, Uttar Pradesh 281121',
  receptionHours: 'Daily · 9:00 AM – 5:00 PM IST',
  phoneDisplay: '+91 7734050553',
  phoneHref: 'tel:+917734050553',
  whatsappNumber: '917734050553',
  emailDisplay: 'booking@foglaashramvrindavan.com',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Fogla+Ashram+Raman+Reiti+Vrindavan+Mathura+Uttar+Pradesh+281121',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Fogla%20Ashram%20Raman%20Reiti%20Vrindavan%20Uttar%20Pradesh%20281121&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Namaste! I would like to inquire about room availability and stay details at Fogla Ashram, Vrindavan.';
  return `https://wa.me/${ASHRAM_INFO.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lawn',
    image: '/images/fogla-ashram-campus.jpg',
    alt: 'Peaceful green lawn, brick-and-cream cottages, and devotees seated together at Fogla Ashram Vrindavan',
    eyebrow: 'Welcome to Fogla Ashram',
    headline: 'Plan Your Stay at Fogla Ashram – Vrindavan’s Premier Ashram Experience',
    subtitle:
      'Experience daily yoga and meditation, peaceful AC & Non-AC accommodation, pure vegetarian meals, and a welcoming spiritual community in the heart of Vrindavan.',
  },
  {
    id: 'slide-courtyard',
    image: '/images/hero-ashram.jpg',
    alt: 'Golden-hour sandstone courtyard arches and tulsi garden paths at Fogla Ashram',
    eyebrow: 'Serene Courtyard Sanctuary · Est. 1978',
    headline: 'Rest Amidst Quiet Courtyards, Tulsi Gardens & Sacred Simplicity',
    subtitle:
      'Clean two-bed and four-bed AC & Non-AC rooms nestled along Raman Reti Road, just minutes from Shri Banke Bihari Ji Mandir, ISKCON, and Prem Mandir.',
  },
  {
    id: 'slide-yamuna',
    image: '/images/vrindavan-yamuna-gaze.jpg',
    alt: 'Golden dusk along the sacred Yamuna River ghats and temples in Vrindavan',
    eyebrow: 'Heart of Braj Bhoomi',
    headline: 'Pure Vegetarian Bhojanalaya & Timeless Devotional Hospitality',
    subtitle:
      'Nourishing Satvik meals cooked in pure desi ghee without onion or garlic, welcoming families, sadhakas, and kirtan sanghas year-round.',
  },
];

export const BEST_AMENITIES: AmenityItem[] = [
  {
    id: 'rooms-amenity',
    title: 'AC & Non-AC Rooms',
    description: '2-bed & 4-bed clean rooms tailored for families and pilgrims.',
    iconName: 'snowflake',
  },
  {
    id: 'dining-amenity',
    title: 'Pure Vegetarian Dining',
    description: 'Hygienic, nourishing sattvic meals in a spacious dining hall.',
    iconName: 'utensils',
  },
  {
    id: 'yoga-amenity',
    title: 'Yoga & Meditation',
    description: 'Daily guided morning & evening sessions for inner peace.',
    iconName: 'sun',
  },
  {
    id: 'katha-hall',
    title: 'Spacious AC Katha Hall',
    description: 'Large air-conditioned main hall ideal for Bhagwad & Kathas.',
    iconName: 'building',
  },
  {
    id: 'parking-amenity',
    title: 'Ample Parking Space',
    description: 'Convenient and sufficient on-site parking for guests & groups.',
    iconName: 'parking',
  },
  {
    id: 'gardens-amenity',
    title: 'Lush Green Gardens',
    description: 'Calm, manicured lawns and greenery for quiet contemplation.',
    iconName: 'trees',
  },
  {
    id: 'temples-amenity',
    title: 'Near Sacred Temples',
    description: 'Central Raman Reiti location close to temples & Yamuna River.',
    iconName: 'mapPin',
  },
  {
    id: 'phone-amenity',
    title: 'Direct Phone Support',
    description: 'Quick room & hall enquiry via',
    phoneLink: ASHRAM_INFO.phoneDisplay,
    iconName: 'phone',
  },
];

export const ROOM_OPTIONS: RoomOption[] = [
  {
    id: 'ac-2-bed',
    title: 'AC Rooms 2 Bed',
    category: 'ac',
    badgeLabel: 'AIR CONDITIONED',
    bedsLabel: '2 Beds',
    comfortLabel: 'AC Comfort',
    image: '/images/ashram-room.jpg',
    imageAlt: 'Clean Air Conditioned 2 Bed room at Fogla Ashram, Vrindavan',
  },
  {
    id: 'non-ac-2-bed',
    title: 'Non-AC Rooms 2 Bed',
    category: 'non-ac',
    badgeLabel: 'NON-AC',
    bedsLabel: '2 Beds',
    comfortLabel: 'Airy & Calm',
    image: '/images/room-nonac-2bed.jpg',
    imageAlt: 'Airy and calm Non-AC 2 Bed room accommodation at Fogla Ashram',
  },
  {
    id: 'ac-4-bed',
    title: 'AC Rooms 4 Bed',
    category: 'ac',
    badgeLabel: 'AIR CONDITIONED',
    bedsLabel: '4 Beds',
    comfortLabel: 'Family Stay',
    image: '/images/room-ac-4bed.jpg',
    imageAlt: 'Spacious Air Conditioned 4 Bed family stay at Fogla Ashram, Vrindavan',
  },
  {
    id: 'non-ac-4-bed',
    title: 'Non-AC Rooms 4 Bed',
    category: 'non-ac',
    badgeLabel: 'NON-AC',
    bedsLabel: '4 Beds',
    comfortLabel: 'Group Stay',
    image: '/images/room-nonac-4bed.jpg',
    imageAlt: 'Spacious Non-AC 4 Bed group accommodation wing at Fogla Ashram',
  },
];

export const SERVICE_REASONS: ServiceReason[] = [
  {
    id: 'spiritual-atmosphere',
    title: 'Deep Spiritual Atmosphere',
    description:
      "Feel the divine energy of Vrindavan all around you. Every corner of Fogla Ashram is filled with peace and the spiritual presence of Lord Krishna's pastimes.",
    iconName: 'sparkles',
  },
  {
    id: 'guided-yoga',
    title: 'Daily Guided Meditation & Yoga',
    description:
      'Join our daily meditation and yoga sessions led by experienced instructors. Achieve inner peace, balance, and better health in a supportive environment.',
    iconName: 'sun',
  },
  {
    id: 'cultural-workshops',
    title: 'Cultural & Spiritual Workshops',
    description:
      'Take part in workshops and talks about Lord Krishna and ancient Indian wisdom. Learn from respected scholars and deepen your understanding of spirituality.',
    iconName: 'book',
  },
  {
    id: 'comfortable-stay',
    title: 'Comfortable & Clean Accommodation',
    description:
      'Choose from a range of rooms, from simple and serene to more luxurious options. Enjoy a peaceful stay that fits your budget and comfort needs.',
    iconName: 'home',
  },
  {
    id: 'pure-veg-meals',
    title: 'Pure Vegetarian Meals',
    description:
      'Relish delicious vegetarian food, cooked with love and devotion. Our meals are healthy, nourishing, and perfect for your spiritual lifestyle.',
    iconName: 'utensils',
  },
  {
    id: 'welcoming-community',
    title: 'Welcoming Community',
    description:
      'Meet people from all over India and the world who share your spiritual interests. Experience a warm, supportive community that feels like family.',
    iconName: 'users',
  },
  {
    id: 'close-sacred-sites',
    title: 'Close to Sacred Sites',
    description:
      "Fogla Ashram is located near famous temples and the holy Yamuna River. Easily visit Vrindavan's spiritual landmarks and soak in the city's devotional energy.",
    fullWidth: true,
    iconName: 'mapPin',
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    quote:
      '“Good place to have food in the ashram. Higenic and friendly environment. Economical food available.”',
    authorLabel: 'Verified Ashram Guest',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote:
      '“Spacious AC hall, sufficient parking and room accommodation for organizing Bhagwad and other Kathas in the heart of Vrindavan.”',
    authorLabel: 'Verified Ashram Guest',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote:
      '“I spent three day here for viplav festival and my experience for this place was great. Dining hall was so huge and also the main hall, grasses are decent here. You will surely enjoy this place.”',
    authorLabel: 'Verified Ashram Guest',
    rating: 5,
  },
];

export const NEARBY_SPOTS: NearbySpot[] = [
  {
    name: 'Pathak Ji Ka Bagicha',
    description: 'Peaceful garden perfect for a morning or evening stroll.',
  },
  {
    name: 'Barang Park',
    description: 'Green space close to the ashram to relax and unwind.',
  },
  {
    name: 'Bagicha Shri Kala Dhari Ji Ka',
    description: 'A serene spot nearby for quiet spiritual reflection.',
  },
  {
    name: 'Kripalu Ji Bagicha',
    description: 'Tranquil garden just a short walk from Fogla Ashram.',
  },
  {
    name: 'Dauji Ki Bagichi Purani Kalideh',
    description: 'Ideal for guests seeking calm and natural surroundings.',
  },
  {
    name: 'Shaym Bagicha',
    description: 'A peaceful retreat just minutes from the ashram.',
  },
  {
    name: 'Sri Hari Hit Vansh Bagichi',
    description: 'Lush greenery and a soothing devotional atmosphere.',
  },
  {
    name: 'Bihari Babu Bagichi',
    description: 'Located nearby, perfect for a peaceful spiritual walk.',
  },
  {
    name: 'Shyam Bagicha',
    description: 'Another lovely garden in Vrindavan to explore.',
  },
  {
    name: 'Shri Krishna Vatika',
    description: 'Beautiful spot nearby for spiritual reflection and relaxation.',
  },
];

export const GALLERY_ROW_TOP: GalleryItem[] = [
  {
    id: 'g-7',
    src: '/images/gallery/gallery7.webp',
    alt: 'Fogla Ashram Raman Reti Road daytime main entrance gate',
    title: 'Raman Reti Road Main Gate',
    caption: 'Shri Bhagwan Bhajan Ashram — Fogla Ashram entrance along Raman Reti Road.',
    objectPosition: 'top',
  },
  {
    id: 'g-8',
    src: '/images/gallery/gallery8.webp',
    alt: 'Fogla Ashram Raman Reti Road entrance illuminated in the evening',
    title: 'Ashram Gate at Evening',
    caption: 'Warmly lit main gate welcoming returning pilgrims after evening darshan.',
    objectPosition: 'top',
  },
  {
    id: 'g-1',
    src: '/images/gallery/gallery1.webp',
    alt: 'Devotees outside Shri Banke Bihari Ji Mandir near Fogla Ashram Vrindavan',
    title: 'Shri Banke Bihari Ji Mandir',
    caption: 'Minutes from Fogla Ashram — pilgrims gathering for Banke Bihari darshan.',
    objectPosition: 'top',
  },
  {
    id: 'g-2',
    src: '/images/gallery/gallery2.webp',
    alt: 'Prem Mandir illuminated at night in Vrindavan',
    title: 'Prem Mandir Evening Darshan',
    caption: 'Illuminated marble temple complex just minutes away along Raman Reti.',
  },
  {
    id: 'g-3',
    src: '/images/gallery/gallery3.webp',
    alt: 'Spacious twin and double bed room at Fogla Ashram Vrindavan',
    title: 'Deluxe Family Room',
    caption: 'Clean, bright twin-and-double layout suited for families visiting Vrindavan.',
  },
  {
    id: 'g-4',
    src: '/images/gallery/gallery4.webp',
    alt: 'Air-conditioned 4-bed family accommodation at Fogla Ashram',
    title: 'AC 4-Bed Family Stay',
    caption: 'Two double beds with split AC and storage for comfortable family yatras.',
  },
  {
    id: 'g-5',
    src: '/images/gallery/gallery5.webp',
    alt: 'Fogla Ashram Shrimad Bhagwat Katha entrance gate in Vrindavan',
    title: 'Fogla Ashram · Katha Entrance Gate',
    caption: 'Ornamental golden entrance arch welcoming devotees for Shrimad Bhagwat Katha.',
    objectPosition: 'top',
  },
  {
    id: 'g-6',
    src: '/images/gallery/gallery6.webp',
    alt: 'Shree Ji Sadan residential accommodation wing at Fogla Ashram Vrindavan',
    title: 'Shree Ji Sadan · Ashram Bhavan',
    caption: 'Clean, modern multi-story residential wing with spacious courtyard arrival.',
    objectPosition: 'top',
  },
];

export const GALLERY_ROW_BOTTOM: GalleryItem[] = [
  {
    id: 'g-campus-building',
    src: '/images/gallery/fogla-ashram-vrindavan.webp',
    alt: 'Fogla Ashram building, neem trees, and main courtyard gate in Vrindavan',
    title: 'Fogla Ashram Campus Entrance',
    caption: 'Shady neem trees and traditional curved veranda wings at Raman Reti.',
  },
  {
    id: 'g-lawn',
    src: '/images/gallery/fogla-ashram-vrindavan-banner.webp',
    alt: 'Lush green lawn, white-and-brick cottages, and devotees at Fogla Ashram',
    title: 'Ashram Lawns & Cottages',
    caption: 'Calm green lawns where devotees gather for satsang, meditation, and rest.',
  },
  {
    id: 'g-corridor',
    src: '/images/gallery/vrindavan-ashram.webp',
    alt: 'Peaceful residential walkway inside Fogla Ashram Vrindavan',
    title: 'Residential Courtyard Walkway',
    caption: 'Quiet arched colonnade corridor linking ground and upper pilgrim wings.',
  },
  {
    id: 'g-nonac-4',
    src: '/images/gallery/non-ac-4-bed-rooms.webp',
    alt: 'Spacious 4-bed room with dining and seating corner at Fogla Ashram',
    title: '4-Bed Group Suite',
    caption: 'Generous double-bed family suite with warm lighting and dining table.',
  },
  {
    id: 'g-nonac-2',
    src: '/images/gallery/non-ac-2-bedroom.webp',
    alt: 'Clean Non-AC 2-bed room with wardrobe and marble floor at Fogla Ashram',
    title: 'Non-AC 2-Bed Room',
    caption: 'Airy two-bed pilgrim room with natural daylight and crisp cotton linens.',
  },
  {
    id: 'g-9',
    src: '/images/gallery/gallery9.webp',
    alt: 'Comfortable multi-bed pilgrim room with bright curtains at Fogla Ashram',
    title: 'Family Pilgrim Suite',
    caption: 'Multi-bed room arranged for families and group pilgrims.',
  },
  {
    id: 'g-10',
    src: '/images/gallery/gallery10.webp',
    alt: 'Air-conditioned 2-bed room with wooden bed and seating area at Fogla Ashram',
    title: 'AC 2-Bed Room',
    caption: 'Restful air-conditioned double room with comfortable seating and fresh linens.',
  },
  {
    id: 'g-11',
    src: '/images/gallery/gallery11.webp',
    alt: 'Large 4-bed group room with seating table at Fogla Ashram',
    title: 'Group Yatra Accommodation',
    caption: 'Spacious twin double-bed layout designed for visiting sanghas.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [...GALLERY_ROW_TOP, ...GALLERY_ROW_BOTTOM];
