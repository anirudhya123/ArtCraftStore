import { Product, Category, User } from '../types';

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Paintings',
    slug: 'paintings',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
    description: 'Bespoke canvas paintings, textured acrylics, and gorgeous oil portraits handmade by independent artists.'
  },
  {
    id: 'cat-2',
    name: 'Wall Decor',
    slug: 'wall-decor',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80',
    description: 'Charming wall hangings, mandala wood plaques, and artistic frames to liven up any space.'
  },
  {
    id: 'cat-3',
    name: 'Handmade Crafts',
    slug: 'handmade-crafts',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&auto=format&fit=crop&q=80',
    description: 'Custom clay accents, woven macrame creations, and delicate pottery sculpted by hand.'
  },
  {
    id: 'cat-4',
    name: 'Resin Art',
    slug: 'resin-art',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&auto=format&fit=crop&q=80',
    description: 'High-gloss resin coasters, customized nameplates, ocean wave trays, and glass-like floral preservation.'
  },
  {
    id: 'cat-5',
    name: 'Gift Items',
    slug: 'gift-items',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&auto=format&fit=crop&q=80',
    description: 'Curated gift boxes, personalized memory frames, and intricate greetings for your loved ones.'
  },
  {
    id: 'cat-6',
    name: 'Paper Craft',
    slug: 'paper-craft',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80',
    description: 'Exquisite paper quilling templates, realistic paper bouquets, and custom origami designs.'
  }
];

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Sunset Glow Canvas Painting',
    slug: 'sunset-glow-canvas-painting',
    category: 'Paintings',
    price: 2499,
    discountPrice: 1999,
    images: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Immerse your room in a warm, comforting golden hour glow. This stunning abstract sunset landscape is meticulously hand-painted using heavy-texture acrylic paint on premium stretched canvas. Each brushstroke is thick and deliberate, creating a wonderful 3D physical texture that captures the fading sunlight cascading over serene mountains. Sealed with professional anti-UV satin varnish to prevent fading and yellowing over decades.',
    shortDescription: 'Textured landscape painting on stretched canvas capturing the warm mountain sunset.',
    size: '12 x 16 inches',
    material: 'Acrylic Paint on Stretched Cotton Canvas',
    color: 'Warm Orange, Crimson, Deep Gold, Earthy Browns',
    stock: 5,
    rating: 4.8,
    isFeatured: true,
    isBestSeller: true,
    createdAt: '2026-06-15T10:00:00Z'
  },
  {
    id: 'prod-2',
    name: 'Handmade Mandala Wooden Wall Art',
    slug: 'handmade-mandala-wooden-wall-art',
    category: 'Wall Decor',
    price: 1850,
    discountPrice: 1599,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A beautiful center of gravity for your living room or meditation corner. This intricate, multi-layered sacred geometry Mandala is entirely hand-drawn and hand-dotted using fine liner acrylic tools on a smooth, circular birch plywood plaque. Symbolizing harmony and completeness, the geometric precision combined with handmade minor organic variations makes it a deeply spiritual and soothing addition to any home.',
    shortDescription: 'Hand-dotted bohemian sacred geometry Mandala on natural wood plaque.',
    size: '14 inches diameter',
    material: 'Premium Birch Plywood, Pigmented Acrylic Ink',
    color: 'Rich Gold, Classic Turquoise, Deep Indigo, Matte White',
    stock: 3,
    rating: 4.9,
    isFeatured: true,
    isBestSeller: false,
    createdAt: '2026-06-18T14:30:00Z'
  },
  {
    id: 'prod-3',
    name: 'Ocean Wave Resin Name Plate',
    slug: 'ocean-wave-resin-name-plate',
    category: 'Resin Art',
    price: 3200,
    discountPrice: 2899,
    images: [
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Bring the soothing essence of the seaside to your front doorstep. Our customized name plates are hand-crafted using multiple layers of high-grade, crystal-clear epoxy resin poured over solid polished teak wood. The lacing technique generates realistic white surf waves crashing onto sandy shorelines. Letters are custom-embossed with gold acrylic mirror sheeting. Send us your customized text during checkout or request a custom-order form!',
    shortDescription: 'Custom multi-layer beach theme epoxy resin and teakwood entrance name plate.',
    size: '18 x 8 inches',
    material: 'Natural Teak Wood, Non-toxic Epoxy Resin, Gold Acrylic Letters',
    color: 'Teal, Deep Ocean Blue, Sand Beige, Metallic Gold',
    stock: 8,
    rating: 4.7,
    isFeatured: false,
    isBestSeller: true,
    createdAt: '2026-06-20T12:00:00Z'
  },
  {
    id: 'prod-4',
    name: 'Everlasting Paper Flower Bouquet',
    slug: 'everlasting-paper-flower-bouquet',
    category: 'Paper Craft',
    price: 1250,
    discountPrice: 999,
    images: [
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A bouquet that never wilts, capturing the beauty of spring forever. Hand-cut and hand-shaped from premium heavyweight Italian crepe paper, each rose, peony, and eucalyptus stem is formed petal by petal with careful attention to natural curves, realistic color gradients, and delicate wire framing. This bouquet makes a spectacular sustainable gift, allergy-free centerpiece, or office desk decor item.',
    shortDescription: 'Stunning premium crepe paper hand-sculpted flower arrangement.',
    size: '15 inches height, 10 inches width',
    material: '180g Italian Crepe Paper, Floral Wire, Natural Jute Ribbon Wrap',
    color: 'Blush Pink, Creamy Vanilla, Sage Green, Coral Accent',
    stock: 12,
    rating: 5.0,
    isFeatured: true,
    isBestSeller: false,
    createdAt: '2026-06-21T09:15:00Z'
  },
  {
    id: 'prod-5',
    name: 'Customized Charcoal Couple Sketch',
    slug: 'customized-couple-sketch',
    category: 'Paintings',
    price: 2100,
    discountPrice: 1799,
    images: [
      'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A breathtaking, timeless romantic souvenir. Send us your favorite photograph, and our lead artist will sketch it into a classical, highly-detailed portrait using professional charcoal and graphite pencils on heavyweight acid-free archival drawing paper. Includes a heavy, matte-black wooden protective frame with mount board.',
    shortDescription: 'Custom hand-drawn charcoal portrait from your photograph, framed.',
    size: 'A3 Size (11.7 x 16.5 inches) with Frame',
    material: 'Archival Drawing Paper, Willow Charcoal, Matted Black Wood Frame',
    color: 'Monochrome (Black, Gray, White)',
    stock: 4,
    rating: 4.9,
    isFeatured: false,
    isBestSeller: true,
    createdAt: '2026-06-22T16:00:00Z'
  },
  {
    id: 'prod-6',
    name: 'Handmade Rakhi Festive Gift Box',
    slug: 'handmade-rakhi-festive-gift-box',
    category: 'Gift Items',
    price: 850,
    discountPrice: 699,
    images: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1605807646983-377bc5a76493?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A beautiful celebration of sibling bond wrapped in artisanal elegance. This gorgeous handmade rigid gift box contains two premium, hand-braided cotton thread Rakhis featuring organic clay centerpieces, a glass vial of roli-chawal, and a set of custom gourmet chocolate truffles. Ideal for expressing love and keeping tradition beautifully natural and sustainable.',
    shortDescription: 'Beautiful handcrafted festive gift set with hand-braided organic rakhis.',
    size: '8 x 6 x 2.5 inches Box',
    material: 'Recycled Cardboard, Cotton Threads, Eco-friendly Clay, Organic Colors',
    color: 'Crimson Red, Saffron Yellow, Metallic Gold',
    stock: 25,
    rating: 4.6,
    isFeatured: false,
    isBestSeller: false,
    createdAt: '2026-06-23T11:45:00Z'
  },
  {
    id: 'prod-7',
    name: 'Woven Macrame Leaf Wall Hanging',
    slug: 'woven-macrame-leaf-wall-hanging',
    category: 'Wall Decor',
    price: 1450,
    discountPrice: 1199,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Infuse your bedroom, nursery, or office with cozy, rustic boho charm. This elegant tapestry features five hand-brushed feather/leaf cotton shapes suspended gracefully from a natural, polished organic driftwood branch gathered from coastal riverbeds. It adds warmth, texture, and organic harmony to clean minimalist walls.',
    shortDescription: 'Elegant hand-knotted macrame feather wall tapestry suspended on natural driftwood.',
    size: '20 inches width, 18 inches drop length',
    material: '100% Organic Natural Cotton Cord, Driftwood',
    color: 'Creamy White, Sage Green, Mustard Yellow, Soft Terracotta',
    stock: 6,
    rating: 4.8,
    isFeatured: true,
    isBestSeller: false,
    createdAt: '2026-06-24T08:00:00Z'
  },
  {
    id: 'prod-8',
    name: 'Cosmic Sky Mini Acrylic Painting',
    slug: 'cosmic-sky-mini-acrylic-painting',
    category: 'Paintings',
    price: 790,
    discountPrice: 599,
    images: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A tiny, breathtaking portal to the infinite universe. Painted under a magnifying glass, this adorable miniature canvas captures a vibrant nebula filled with distant swirling galaxies, glowing constellations, and silent cosmic dust clouds. Comes with a cute miniature natural pine wood display easel that fits perfectly on small bookshelves or bedside tables.',
    shortDescription: 'Vibrant celestial miniature painting with a miniature pine easel.',
    size: '4 x 4 inches (canvas) with 6 inch easel',
    material: 'Professional Artist Acrylics, Mini Stretched Canvas, Pine Wood Easel',
    color: 'Galactic Purple, Deep Magenta, Prussian Blue, Speckled White Stars',
    stock: 10,
    rating: 4.9,
    isFeatured: false,
    isBestSeller: false,
    createdAt: '2026-06-25T14:15:00Z'
  },
  {
    id: 'prod-9',
    name: 'Aroma Terracotta Festive Diya Set',
    slug: 'aroma-terracotta-festive-diya-set',
    category: 'Handmade Crafts',
    price: 650,
    discountPrice: 499,
    images: [
      'https://images.unsplash.com/photo-1605807646983-377bc5a76493?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Brighten your festive nights with warm organic fragrance. This collection of six traditional terracotta clay diyas are hand-molded, hand-baked, and beautifully decorated by local potters using bright gold and copper paint. Each diya is pre-filled with organic soy wax infused with royal sandalwood essential oil and topped with a biodegradable cotton wick.',
    shortDescription: 'Set of 6 hand-painted terracotta soy wax diyas with sandalwood aroma.',
    size: '3 inches diameter each',
    material: 'Traditional Sourced Terracotta Clay, Organic Soy Wax, Sandalwood Essential Oil',
    color: 'Gold, Terracotta Brown, Metallic Copper, Creamy Yellow Wax',
    stock: 30,
    rating: 4.7,
    isFeatured: false,
    isBestSeller: true,
    createdAt: '2026-06-26T10:20:00Z'
  },
  {
    id: 'prod-10',
    name: 'Custom Dried Floral Resin Frame',
    slug: 'custom-dried-floral-resin-frame',
    category: 'Resin Art',
    price: 1999,
    discountPrice: 1699,
    images: [
      'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Freeze-frame the beautiful moments of your special occasions. We press and dry authentic wildflowers, baby\'s breath, and real ferns, and carefully suspend them in high-clarity resin inside a gorgeous rustic wooden table-stand frame. Highly customizable to include photos, dates, or custom quotes to celebrate milestones.',
    shortDescription: 'Preserved real dried botanical floral elements cast in resin frame.',
    size: '8 x 10 inches',
    material: 'Real Pressed Flowers, Non-yellowing Resin, Weathered Oak Frame',
    color: 'Transparent, Soft Green, Pressed Pink and Yellow Buds, Oak Brown',
    stock: 5,
    rating: 4.9,
    isFeatured: true,
    isBestSeller: true,
    createdAt: '2026-06-27T09:00:00Z'
  },
  {
    id: 'prod-11',
    name: 'Handcrafted Clay Ganesha Idol',
    slug: 'handcrafted-clay-ganesha-idol',
    category: 'Handmade Crafts',
    price: 1590,
    discountPrice: 1250,
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1605807646983-377bc5a76493?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'An elegant icon of auspicious beginnings, sculpted entirely by hand without a single industrial mold. This clay Lord Ganesha idol is crafted from riverbed terracotta clay, air-dried, and finished in a subtle earthy wash with detailed hand-etched dynamic crown contours, fine jewelry, and standard blessing gestures.',
    shortDescription: 'Artisanal clay Ganesha figurine, clay-molded and hand-carved.',
    size: '5.5 x 4 x 3.5 inches',
    material: 'Natural Riverbed Silt Terracotta Clay, Acrylic Accent Wash',
    color: 'Terracotta Red, Pale Gold, Earthy Slate Grey',
    stock: 7,
    rating: 4.9,
    isFeatured: true,
    isBestSeller: false,
    createdAt: '2026-06-28T12:00:00Z'
  },
  {
    id: 'prod-12',
    name: 'Handmade Calligraphy Greeting Cards',
    slug: 'handmade-calligraphy-greeting-cards',
    category: 'Paper Craft',
    price: 550,
    discountPrice: 420,
    images: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Express your sentiments with the tactile luxury of cotton paper. This set of 5 assorted greeting cards is crafted from 300gsm deckle-edged handmade cotton rag paper. Each card is hand-lettered with metallic gold and deep bronze calligraphy using vintage dip-pens. Perfect for anniversaries, birthdays, thanks, and congratulations.',
    shortDescription: 'Pack of 5 deckle-edged cotton rag greeting cards with gold dip-pen calligraphy.',
    size: 'A6 size (4.1 x 5.8 inches) with envelopes',
    material: '300gsm Recycled Cotton Rag Paper, Metallic Gold Ink, Kraft Envelopes',
    color: 'Ivory White, Classic Kraft, Shiny Gold, Sepia',
    stock: 15,
    rating: 5.0,
    isFeatured: false,
    isBestSeller: false,
    createdAt: '2026-06-29T15:30:00Z'
  }
];

export const mockUsers: User[] = [
  {
    id: 'usr-admin',
    name: 'Anirudh Admin',
    email: 'anirudhyad54@gmail.com',
    phone: '9876543210',
    address: '123 Fine Arts Lane, Creative Colony',
    role: 'admin'
  },
  {
    id: 'usr-customer',
    name: 'Arun Kumar',
    email: 'arun@creative.com',
    phone: '9123456789',
    address: '456 Gallery Boulevard, Wall Decor Square, New Delhi',
    role: 'customer'
  }
];
