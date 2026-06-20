/**
 * Seed source data for Happy — a Chennai-focused wedding marketplace.
 *
 * NOTE: All businesses, names, reviews and stories below are original and
 * fictional, created for this demo. They are *not* copied from any real
 * directory. The structure mirrors a typical Indian wedding marketplace so
 * the app feels real, but the content is our own.
 */

// ---------------------------------------------------------------------------
// Chennai neighbourhoods used across listings
// ---------------------------------------------------------------------------
export const CHENNAI_AREAS = [
  'T. Nagar',
  'Adyar',
  'Anna Nagar',
  'Velachery',
  'Mylapore',
  'Nungambakkam',
  'Besant Nagar',
  'ECR (East Coast Road)',
  'OMR (Old Mahabalipuram Road)',
  'Egmore',
  'Kilpauk',
  'Porur',
  'Alwarpet',
  'Royapettah',
  'Guindy',
  'Sholinganallur',
  'Chromepet',
  'Tambaram',
  'Perungudi',
  'Vadapalani',
];

// ---------------------------------------------------------------------------
// Category definitions
// ---------------------------------------------------------------------------
export const CATEGORIES = [
  {
    name: 'Wedding Venues',
    slug: 'venues',
    icon: '🏛️',
    tagline: 'Kalyana mandapams, banquet halls & resorts',
    description:
      'From grand kalyana mandapams in Mylapore to beachside resorts on ECR, find the perfect setting for your Chennai wedding.',
  },
  {
    name: 'Photographers',
    slug: 'photographers',
    icon: '📸',
    tagline: 'Candid, traditional & cinematic',
    description: 'Storytellers who capture every garland, glance and grin of your big day.',
  },
  {
    name: 'Bridal Makeup',
    slug: 'makeup',
    icon: '💄',
    tagline: 'Bridal & engagement looks',
    description: 'HD, airbrush and classic Kanjivaram-ready bridal makeup artists across Chennai.',
  },
  {
    name: 'Mehendi Artists',
    slug: 'mehndi',
    icon: '🌿',
    tagline: 'Intricate henna artistry',
    description: 'Bridal mehendi from delicate minimal to full-arm Rajasthani and Arabic designs.',
  },
  {
    name: 'Decor & Florists',
    slug: 'decor',
    icon: '🌸',
    tagline: 'Mandap, stage & floral design',
    description: 'Decorators who turn halls into dreamscapes — florals, drapes, lighting and themes.',
  },
  {
    name: 'Caterers',
    slug: 'catering',
    icon: '🍽️',
    tagline: 'Sadhya, multi-cuisine & live counters',
    description: 'Authentic Chettinad feasts, traditional banana-leaf sadhya and global live counters.',
  },
  {
    name: 'Bridal Wear',
    slug: 'bridal-wear',
    icon: '👗',
    tagline: 'Kanjivaram, lehengas & couture',
    description: 'Silk sarees, designer lehengas and bespoke bridal couture from Chennai studios.',
  },
  {
    name: 'Wedding Planners',
    slug: 'planners',
    icon: '📋',
    tagline: 'Full-service & day-of coordination',
    description: 'Planners who handle everything end-to-end so you can simply enjoy the celebration.',
  },
  {
    name: 'Invitations',
    slug: 'invitations',
    icon: '✉️',
    tagline: 'Print & digital invites',
    description: 'Traditional foil-pressed cards to animated digital invitations and save-the-dates.',
  },
  {
    name: 'Music & DJ',
    slug: 'music-dj',
    icon: '🎶',
    tagline: 'DJs, nadaswaram & live bands',
    description: 'From traditional nadaswaram-thavil to high-energy sangeet DJs and live bands.',
  },
  {
    name: 'Choreographers',
    slug: 'choreographers',
    icon: '💃',
    tagline: 'Sangeet & first-dance choreography',
    description: 'Make your sangeet unforgettable with choreographed family performances.',
  },
  {
    name: 'Jewellery',
    slug: 'jewellery',
    icon: '💍',
    tagline: 'Temple, diamond & rental sets',
    description: 'Antique temple jewellery, diamond bridal sets and curated rental collections.',
  },
];

// ---------------------------------------------------------------------------
// Per-category content pools used to generate vendors
// ---------------------------------------------------------------------------
export const CATEGORY_CONTENT = {
  venues: {
    namePrefixes: ['Sri', 'The', 'Royal', 'Sankara', 'Annapoorna', 'Velvet', 'Marina', 'Coromandel', 'Kovai', 'Pearl'],
    nameCores: ['Kalyana Mandapam', 'Banquet & Convention', 'Grand Palace', 'Wedding Gardens', 'Mahal', 'Residency', 'Beach Resort', 'Conventions', 'Hall & Lawns', 'Celebration Hall'],
    priceRange: [80000, 600000],
    priceUnit: 'venue rental',
    services: ['AC banquet hall', 'In-house catering', 'Valet parking', 'Bridal suite', 'Power backup', 'Open lawn', 'Stage & green room', 'Accommodation rooms'],
    highlights: ['Seats 200–2000 guests', 'Spacious car parking', 'In-house decor team', 'Central Chennai location'],
    hasCapacity: true,
  },
  photographers: {
    namePrefixes: ['Frame', 'Aperture', 'Studio', 'Lens &', 'Candid', 'Golden Hour', 'Silver', 'Moments by', 'Eternal', 'Pixel'],
    nameCores: ['Tales', 'Stories', 'Pictures', 'Light', 'Co.', 'Studios', 'Films', 'Weddings', 'Memories', 'Diaries'],
    priceRange: [40000, 350000],
    priceUnit: 'per day',
    services: ['Candid photography', 'Traditional photography', 'Cinematic film', 'Drone coverage', 'Same-day edit', 'Pre-wedding shoot', 'Photo album', 'Two photographers'],
    highlights: ['10+ years experience', 'Candid & cinematic specialists', 'Quick turnaround', 'Premium albums included'],
    hasCapacity: false,
  },
  makeup: {
    namePrefixes: ['Glow by', 'Blush', 'The Bridal', 'Glam', 'Luxe', 'Maquillage by', 'Rouge', 'Radiance', 'Kohl', 'Aura'],
    nameCores: ['Studio', 'Atelier', 'Artistry', 'Room', 'Lounge', 'by Divya', 'by Meera', 'Bar', 'Co.', 'House'],
    priceRange: [12000, 90000],
    priceUnit: 'per look',
    services: ['HD bridal makeup', 'Airbrush makeup', 'Engagement look', 'Reception look', 'Saree draping', 'Hairstyling', 'Trial session', 'Family makeup'],
    highlights: ['HD & airbrush specialist', 'Long-lasting, sweat-proof', 'Premium products', 'Saree draping included'],
    hasCapacity: false,
  },
  mehndi: {
    namePrefixes: ['Henna', 'Mehendi by', 'The Henna', 'Inked', 'Maroon', 'Heena', 'Artful', 'Crimson', 'Leaf &', 'Bridal'],
    nameCores: ['Studio', 'Artistry', 'by Priya', 'Tales', 'Lounge', 'Co.', 'Designs', 'House', 'by Fathima', 'Hands'],
    priceRange: [4000, 45000],
    priceUnit: 'bridal package',
    services: ['Bridal full hands & feet', 'Arabic mehendi', 'Rajasthani designs', 'Portrait mehendi', 'Guest mehendi', 'Organic henna', 'Glitter & stones', 'Same-day booking'],
    highlights: ['Organic, dark-staining cones', 'Intricate bridal detailing', 'On-time, no rush', 'Team for guest mehendi'],
    hasCapacity: false,
  },
  decor: {
    namePrefixes: ['Bloom', 'The Decor', 'Petals &', 'Marigold', 'Lush', 'Festoon', 'Drape', 'Orchid', 'Saffron', 'Velvet'],
    nameCores: ['Studio', 'Events', 'Decorators', 'Co.', 'Designs', 'by Arjun', 'Affairs', 'House', 'Concepts', 'Stories'],
    priceRange: [60000, 800000],
    priceUnit: 'event decor',
    services: ['Mandap decor', 'Stage & backdrop', 'Floral installations', 'Entrance decor', 'Theme decor', 'Lighting design', 'Table centrepieces', 'Welcome board'],
    highlights: ['Bespoke theme design', 'Fresh & imported florals', 'In-house production unit', 'On-time setup guaranteed'],
    hasCapacity: false,
  },
  catering: {
    namePrefixes: ['Annapoorna', 'Sri Krishna', 'The Feast', 'Aahaaram', 'Spice', 'Banana Leaf', 'Chettinad', 'Royal', 'Saravana', 'Ruchi'],
    nameCores: ['Caterers', 'Catering Co.', 'Kitchens', 'Feasts', 'Catering Services', 'Banquets', 'Foods', 'Catering', 'Kitchen', 'Hospitality'],
    priceRange: [450, 2500],
    priceUnit: 'per plate',
    services: ['Traditional sadhya', 'Chettinad cuisine', 'North Indian menu', 'Live counters', 'Chaat & snacks', 'Dessert station', 'Welcome drinks', 'Filter coffee counter'],
    highlights: ['Authentic banana-leaf sadhya', 'Hygienic, FSSAI certified', 'Live counters available', 'Custom menu tasting'],
    hasCapacity: false,
  },
  'bridal-wear': {
    namePrefixes: ['The Silk', 'Kanchi', 'Drape', 'Aabharanam', 'Maharani', 'Thread &', 'Zari', 'Vastra', 'The Bridal', 'Mor'],
    nameCores: ['Studio', 'Couture', 'House', 'by Lakshmi', 'Boutique', 'Atelier', 'Saree Co.', 'Designs', 'Trunk', 'Closet'],
    priceRange: [15000, 250000],
    priceUnit: 'starting outfit',
    services: ['Kanjivaram silk sarees', 'Designer lehengas', 'Bespoke blouses', 'Reception gowns', 'Groom sherwanis', 'Custom tailoring', 'Rental couture', 'Styling consult'],
    highlights: ['Handwoven Kanjivaram', 'Custom couture in 3–4 weeks', 'In-house tailoring', 'Rental options available'],
    hasCapacity: false,
  },
  planners: {
    namePrefixes: ['Knot', 'The Wedding', 'Shaadi', 'Forever', 'Celebrate', 'Vivah', 'Eternal', 'Bliss', 'The Big Day', 'Marigold'],
    nameCores: ['Planners', 'Co.', 'Events', 'by Nisha', 'Affairs', 'Weddings', 'Company', 'Studio', 'Collective', 'House'],
    priceRange: [100000, 1500000],
    priceUnit: 'full planning',
    services: ['Full wedding planning', 'Day-of coordination', 'Vendor management', 'Budget planning', 'Destination weddings', 'Theme conceptualisation', 'Guest logistics', 'Hospitality desk'],
    highlights: ['End-to-end execution', 'Trusted vendor network', 'Transparent budgeting', 'Dedicated coordinator'],
    hasCapacity: false,
  },
  invitations: {
    namePrefixes: ['Paper', 'The Invite', 'Foil &', 'Pressed', 'Ink', 'Card', 'Wedlock', 'The Card', 'Letterpress', 'Scroll'],
    nameCores: ['Studio', 'Co.', 'Press', 'Designs', 'Stories', 'House', 'Bar', 'Lab', 'Atelier', 'Works'],
    priceRange: [80, 1200],
    priceUnit: 'per card',
    services: ['Foil-pressed cards', 'Box invitations', 'Digital invites', 'Animated e-invites', 'Save the dates', 'Scroll invitations', 'Custom illustration', 'Bulk printing'],
    highlights: ['Custom design included', 'Foil, laser & letterpress', 'Digital + print options', 'Fast bulk delivery'],
    hasCapacity: false,
  },
  'music-dj': {
    namePrefixes: ['Beat', 'The Sound', 'Decibel', 'Rhythm', 'Bass', 'Live &', 'Tempo', 'Echo', 'Pulse', 'Nadam'],
    nameCores: ['Collective', 'DJs', 'Co.', 'Productions', 'Events', 'Music', 'House', 'Crew', 'Studio', 'Band'],
    priceRange: [20000, 200000],
    priceUnit: 'per event',
    services: ['Sangeet DJ', 'Live band', 'Nadaswaram-thavil', 'Sound & lighting', 'MC / anchor', 'LED dance floor', 'Acoustic duo', 'Playlist curation'],
    highlights: ['Pro-grade sound system', 'Traditional + Bollywood mixes', 'Experienced live MC', 'Backup equipment on site'],
    hasCapacity: false,
  },
  choreographers: {
    namePrefixes: ['Step', 'The Dance', 'Twirl', 'Move', 'Groove', 'Footloose', 'Nritya', 'Beat', 'Spotlight', 'Encore'],
    nameCores: ['Studio', 'Co.', 'Crew', 'Academy', 'by Rahul', 'Works', 'House', 'Collective', 'Lab', 'Stories'],
    priceRange: [15000, 120000],
    priceUnit: 'sangeet package',
    services: ['Sangeet choreography', 'Couple first dance', 'Family group sets', 'Flash mob', 'Online rehearsals', 'Concept & theme', 'Entry choreography', 'Costume guidance'],
    highlights: ['Beginner-friendly steps', 'Flexible rehearsal timings', 'Fun, easy routines', 'Online sessions available'],
    hasCapacity: false,
  },
  jewellery: {
    namePrefixes: ['Temple', 'The Jewel', 'Aabharanam', 'Swarna', 'Antique', 'Maanya', 'Stone &', 'Heritage', 'Lustre', 'Kundan'],
    nameCores: ['Studio', 'Jewels', 'Co.', 'House', 'by Sita', 'Collection', 'Designs', 'Atelier', 'Trunk', 'Boutique'],
    priceRange: [8000, 400000],
    priceUnit: 'bridal set',
    services: ['Temple jewellery', 'Diamond bridal sets', 'Polki & kundan', 'Rental sets', 'Custom design', 'Haaram & vaddanam', 'Maang tikka & jhumkas', 'Imitation collections'],
    highlights: ['Authentic temple designs', 'Buy or rent options', 'Custom commissions', 'Certified diamonds'],
    hasCapacity: false,
  },
};

// ---------------------------------------------------------------------------
// Review content pools
// ---------------------------------------------------------------------------
export const REVIEW_AUTHORS = [
  'Aishwarya R.', 'Karthik S.', 'Divya Menon', 'Vignesh K.', 'Priya Raghavan', 'Sandeep N.',
  'Lakshmi Priya', 'Arun Prakash', 'Meghna S.', 'Hari Krishnan', 'Sneha V.', 'Bhavana R.',
  'Ramya Subramanian', 'Naveen Kumar', 'Deepika M.', 'Surya Narayanan', 'Janani B.', 'Akshaya R.',
];

export const REVIEW_TITLES = [
  'Made our day perfect', 'Highly recommend', 'Beyond our expectations', 'Professional and warm',
  'Worth every rupee', 'So glad we chose them', 'Stress-free experience', 'Absolutely loved it',
];

export const REVIEW_BODIES = [
  'They understood exactly what we wanted and delivered flawlessly. Communication was prompt and the whole team was a pleasure to work with.',
  'From the first meeting to the final day, everything was handled with so much care. Our families could not stop praising them.',
  'Punctual, professional and genuinely warm people. The quality far exceeded what we paid for.',
  'We were nervous about this part of the wedding but they made it completely effortless. Cannot recommend enough.',
  'Beautiful work and a fantastic team. They went above and beyond on the wedding day without us even asking.',
  'Great value for the price. They were patient with all our last-minute changes and never made us feel rushed.',
  'Everyone keeps asking us about them! Truly one of the best decisions we made for our wedding.',
];

// ---------------------------------------------------------------------------
// Real weddings (editorial inspiration content)
// ---------------------------------------------------------------------------
export const REAL_WEDDINGS = [
  {
    title: 'A Mylapore Temple Wedding in Crimson & Gold',
    slug: 'mylapore-temple-wedding-crimson-gold',
    couple: 'Aarthi & Karthik',
    venueName: 'Sri Kalyana Mandapam, Mylapore',
    story:
      'Aarthi and Karthik kept their celebration rooted in tradition — a sunrise muhurtham, Kanjivaram silks in crimson and gold, and a banana-leaf sadhya that guests still talk about. The mandap was wrapped in marigold and jasmine, with brass lamps lining the aisle.',
    tags: ['Traditional', 'Temple Wedding', 'Kanjivaram', 'Morning Muhurtham'],
    featuredVendors: ['Sri Kalyana Mandapam', 'Frame Tales', 'Glow by Studio'],
  },
  {
    title: 'A Breezy ECR Beach Resort Celebration',
    slug: 'ecr-beach-resort-celebration',
    couple: 'Sneha & Rohan',
    venueName: 'Coromandel Beach Resort, ECR',
    story:
      'Sneha and Rohan traded the banquet hall for the sea breeze. A pastel floral mandap on the sand, a sunset sangeet, and a midnight dessert counter made for an intimate, modern celebration with 180 of their closest people.',
    tags: ['Beach Wedding', 'Pastel', 'Destination', 'Sangeet'],
    featuredVendors: ['Coromandel Beach Resort', 'Bloom Studio', 'Beat Collective'],
  },
  {
    title: 'A Minimal Modern Wedding in Nungambakkam',
    slug: 'minimal-modern-wedding-nungambakkam',
    couple: 'Divya & Aravind',
    venueName: 'The Grand Palace, Nungambakkam',
    story:
      'Clean lines, ivory drapes and a single statement floral arch — Divya and Aravind proved that less is more. A muted palette of sage and champagne ran through everything from the invites to the table settings.',
    tags: ['Modern', 'Minimal', 'Ivory & Sage', 'City Wedding'],
    featuredVendors: ['The Grand Palace', 'Aperture Stories', 'Petals & Events'],
  },
  {
    title: 'A Joyful Chettinad Feast in Karaikudi Style',
    slug: 'chettinad-feast-karaikudi-style',
    couple: 'Janani & Surya',
    venueName: 'Royal Conventions, Anna Nagar',
    story:
      'The food was the headline act. Janani and Surya brought authentic Chettinad flavours to Anna Nagar with live appam counters, fragrant biryani and a dessert spread of paal payasam and adhirasam.',
    tags: ['Chettinad', 'Foodie Wedding', 'Traditional', 'Live Counters'],
    featuredVendors: ['Royal Conventions', 'Chettinad Caterers', 'Golden Hour Studios'],
  },
  {
    title: 'An Intimate Garden Engagement in Adyar',
    slug: 'intimate-garden-engagement-adyar',
    couple: 'Meghna & Vikram',
    venueName: 'Velvet Hall & Lawns, Adyar',
    story:
      'Fairy lights in the trees, a string quartet and 60 guests — Meghna and Vikram chose warmth over scale for their engagement. The bride wore a blush organza saree and the couple cut a four-tier rose cake at dusk.',
    tags: ['Engagement', 'Garden', 'Intimate', 'Fairy Lights'],
    featuredVendors: ['Velvet Hall & Lawns', 'Candid Co.', 'Blush Atelier'],
  },
  {
    title: 'A Grand Two-Day Affair on OMR',
    slug: 'grand-two-day-affair-omr',
    couple: 'Akshaya & Naveen',
    venueName: 'Pearl Conventions, OMR',
    story:
      'A mehendi brunch, a glittering sangeet and a regal muhurtham across two days. Akshaya and Naveen went all out with a 12-foot floral mandap, a live band and choreographed family performances that brought the house down.',
    tags: ['Grand', 'Two-Day', 'Sangeet', 'Floral Mandap'],
    featuredVendors: ['Pearl Conventions', 'Bloom Studio', 'Step Studio'],
  },
];
