// Centralized Configuration for P&P Bakers
// Edit business details, promotional offers, cakes, gallery, reviews, and FAQs here.

const SITE_CONFIG = {
  brandName: "P&P Bakers",
  tagline: "Baked with Love, Crafted for Every Celebration.",
  whatsappNumber: "919971837393", // Country code + number without '+' or spaces
  contactNumber: "+91 99718 37393",
  address: "Shop 12, Main Market, Sector 18, Noida, Uttar Pradesh",
  businessHours: "Mon – Sun: 10:00 AM – 9:00 PM",
  facebookUrl: "https://www.facebook.com/share/1Cvse9YGUF/",
  googleMapsUrl: "https://maps.google.com/?q=Sector+18+Noida",

  // Set enabled: false to hide the promotional offer banner
  promotionalOffer: {
    enabled: true,
    badge: "Pre-Booking Privilege",
    heading: "Flat 15% Off on Pre-Booked Celebration Cakes",
    description: "Book your birthday, anniversary or party cake at least 24 hours in advance and enjoy a special discount.",
    percentage: "15%",
    couponCode: "SWEET15"
  },

  // Centralized Cake Product Catalog
  cakes: [
    {
      id: "belgian-dark-chocolate-truffle",
      name: "Belgian Dark Chocolate Truffle",
      category: "Chocolate",
      weight: "500g",
      dietary: "Eggless Available",
      price: 750,
      topSeller: true,
      description: "Rich dark Belgian chocolate ganache layered between moist cocoa sponge, finished with a glossy truffle glaze.",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "fresh-strawberry-cream-cake",
      name: "Fresh Strawberry Cream Cake",
      category: "Fruit & Classic",
      weight: "500g",
      dietary: "Eggless Available",
      price: 680,
      topSeller: false,
      description: "Light vanilla sponge layered with whipped dairy cream and fresh hand-sliced strawberries.",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "royal-red-velvet-cheese-cake",
      name: "Royal Red Velvet Cheese Cake",
      category: "Celebration",
      weight: "1kg",
      dietary: "Eggless Available",
      price: 1350,
      topSeller: true,
      description: "Velvety cocoa-tinted sponge paired with smooth cream cheese frosting for birthdays and anniversaries.",
      image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "hazelnut-ferrero-crunch",
      name: "Hazelnut Ferrero Crunch",
      category: "Chocolate",
      weight: "500g",
      dietary: "Eggless Available",
      price: 890,
      topSeller: true,
      description: "Roasted hazelnut praline and silky chocolate mousse topped with crisp wafer crunch.",
      image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "classic-pineapple-gateau",
      name: "Classic Pineapple Gateau",
      category: "Fruit & Classic",
      weight: "500g",
      dietary: "Eggless Available",
      price: 550,
      topSeller: false,
      description: "Soft sponge soaked in light pineapple syrup with juicy fruit chunks and fresh whipped cream.",
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "floral-two-tier-wedding-cake",
      name: "Floral Two-Tier Wedding Cake",
      category: "Wedding Cakes",
      weight: "2kg",
      dietary: "Eggless Available",
      price: 2800,
      topSeller: false,
      description: "Elegant two-tier celebration cake finished in smooth buttercream and delicate floral accents.",
      image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "butterscotch-praline-delight",
      name: "Butterscotch Praline Delight",
      category: "Fruit & Classic",
      weight: "500g",
      dietary: "Eggless Available",
      price: 620,
      topSeller: false,
      description: "Caramelized butterscotch sauce and crunchy house-made praline folded into fluffy cream.",
      image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "ivory-pearl-anniversary-cake",
      name: "Ivory Pearl Anniversary Cake",
      category: "Wedding Cakes",
      weight: "1.5kg",
      dietary: "Eggless Available",
      price: 2200,
      topSeller: false,
      description: "Minimalist ivory finish adorned with edible pearls and your choice of Belgian chocolate or vanilla berry filling.",
      image: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // Upgraded Portfolio Gallery (first and last items span wide on desktop)
  gallery: [
    {
      title: "Belgian Chocolate Drip Cake",
      tag: "Chocolate",
      featured: true,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Birthday Celebration Cake",
      tag: "Birthday",
      featured: false,
      image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Anniversary Berry Cake",
      tag: "Anniversary",
      featured: false,
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Floral Tiered Wedding Cake",
      tag: "Wedding",
      featured: true,
      image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1000&q=80"
    }
  ],

  // Static Testimonials (Editable)
  reviews: [
    {
      name: "Priya Sharma",
      initials: "PS",
      occasion: "Birthday Celebration",
      rating: 5,
      text: "Ordered the Belgian Dark Chocolate Truffle for my daughter's birthday. The sponge was super fresh, balanced in sweetness, and delivered right on time."
    },
    {
      name: "Rohit Verma",
      initials: "RV",
      occasion: "Anniversary Order",
      rating: 5,
      text: "Enquiring on WhatsApp was effortless. The Royal Red Velvet Cheese Cake looked elegant and every guest loved the taste."
    },
    {
      name: "Ananya Kapoor",
      initials: "AK",
      occasion: "Family Gathering",
      rating: 5,
      text: "Hands down the best eggless cakes we have tried. The Hazelnut Ferrero Crunch had an amazing texture and rich chocolate flavour."
    }
  ],

  // Editable FAQ items based on bakery policies
  faqs: [
    {
      question: "Are eggless cakes available?",
      answer: "Yes, we offer eggless options across most of our cake flavours. Please mention your preference while enquiring on WhatsApp."
    },
    {
      question: "What cake sizes are available?",
      answer: "Our standard cakes are available starting from 500g, 1kg, and 2kg. Multi-tier and larger celebration sizes can be prepared on request."
    },
    {
      question: "Can I customize my cake?",
      answer: "Yes, we craft custom birthday, anniversary, wedding, and theme-based cakes. Share your reference image, flavour, and weight on WhatsApp."
    },
    {
      question: "How early should I place an order?",
      answer: "We recommend placing orders at least 24 hours in advance for signature cakes and 2–3 days in advance for multi-tier or wedding cakes."
    },
    {
      question: "Do you offer same-day delivery?",
      answer: "Same-day delivery is available on select signature cakes depending on slot availability. Contact us on WhatsApp to confirm."
    },
    {
      question: "How can I enquire about prices?",
      answer: "Click the 'Enquire' button on any cake card or preview popup to receive exact pricing for your preferred weight and design on WhatsApp."
    },
    {
      question: "Which areas do you deliver to?",
      answer: "Please share your delivery pin code or locality on WhatsApp and we will confirm delivery availability and charges."
    }
  ]
};
