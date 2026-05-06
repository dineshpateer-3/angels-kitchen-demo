export type BusinessImage = {
  src: string;
  alt: string;
  label: string;
};

export const business = {
  name: "Angels in My Kitchen",
  shortName: "Angels",
  category: "Bakery, confectionery store and fast food restaurant",
  seoDescription:
    "A premium mobile-first website demo for Angels in My Kitchen, a Delhi-NCR bakery known for cakes, pastries, desserts and fresh baked treats.",
  tagline: "Fresh cakes, pastries and celebration bakes from Delhi-NCR's beloved bakery chain.",
  headline: "Dark chocolate, fresh cream and celebration cakes for every kind of occasion.",
  description:
    "Angels in My Kitchen is a Delhi-NCR bakery and confectionery chain serving cakes, pastries, breads, puffs and desserts for birthdays, gifting and daily cravings.",
  established: "Founded in 2003",
  founders: "Founded by Bijoy Majhi and Bhupesh Kumar Jain",
  outletCount: "Public news coverage reports 20 outlets across Delhi-NCR.",
  story:
    "Public listings describe Angels in My Kitchen as a North Indian bakery and confectionery chain that began in New Friends Colony and grew across Delhi-NCR. The demo uses accessible profile details for the Defence Colony outlet, with outlet-specific fields kept editable below.",
  address: "Shop no 31, Main Market, Block A, Defence Colony, New Delhi, Delhi 110024, India",
  area: "Defence Colony, New Delhi",
  phone: "+91 11 4155 1122",
  whatsappNumber: "919899411002",
  whatsappNote:
    "WhatsApp number uses the publicly listed company mobile. Replace it if the outlet has a dedicated WhatsApp line.",
  email: "info@angelsinmykitchen.in",
  website: "https://www.angelsinmykitchen.in",
  googleBusinessLink: "https://share.google/6yrcMObAVt5RLt9K1",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Angels%20in%20My%20Kitchen%20Shop%20no%2031%20Main%20Market%20Block%20A%20Defence%20Colony%20New%20Delhi%20110024",
  rating: {
    value: "4.1",
    count: "219 Google reviews",
    sourceLabel: "public profile data"
  },
  hoursNote:
    "Zomato lists 9AM-10PM for the Defence Colony outlet. Tripadvisor shows 8AM-10PM. Confirm final timings with the owner before launch.",
  hours: [
    "Monday: 9AM-10PM",
    "Tuesday: 9AM-10PM",
    "Wednesday: 9AM-10PM",
    "Thursday: 9AM-10PM",
    "Friday: 9AM-10PM",
    "Saturday: 9AM-10PM",
    "Sunday: 9AM-10PM"
  ],
  nav: [
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Popular", href: "#popular" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" }
  ],
  images: {
    hero: {
      src: "/assets/google-photo-5.jpg",
      alt: "Premium chocolate cake by Angels in My Kitchen",
      label: "Real profile photo"
    },
    gallery: [
      {
        src: "/assets/google-photo-5.jpg",
        alt: "Premium chocolate cake with Angels in My Kitchen branding",
        label: "Signature cake"
      },
      {
        src: "/assets/google-photo-2.jpg",
        alt: "Cake and pastry counter at Angels in My Kitchen",
        label: "Cake counter"
      },
      {
        src: "/assets/google-photo-3.jpg",
        alt: "Layered cake slice with festive lights",
        label: "Dessert detail"
      },
      {
        src: "/assets/google-photo-4.jpg",
        alt: "Angels in My Kitchen cafe storefront at night",
        label: "Cafe frontage"
      },
      {
        src: "/assets/google-photo-1.jpg",
        alt: "Angels in My Kitchen storefront in Defence Colony",
        label: "Defence Colony"
      },
      {
        src: "/assets/google-photo-6.jpg",
        alt: "Bakery interior and cakes",
        label: "Bakery interior"
      },
      {
        src: "/assets/angels-photo-1.jpg",
        alt: "Chocolate and almond cake slice at Angels in My Kitchen",
        label: "Cake close-up"
      },
      {
        src: "/assets/angels-photo-2.jpg",
        alt: "Cake display counter at Angels in My Kitchen",
        label: "Dessert counter"
      },
      {
        src: "/assets/angels-photo-3.jpg",
        alt: "Angels in My Kitchen bakery storefront",
        label: "Storefront"
      },
      {
        src: "/assets/zomato-photo-1.jpg",
        alt: "Angels in My Kitchen food photo from public listing",
        label: "Listing photo"
      },
      {
        src: "/assets/zomato-photo-2.jpg",
        alt: "Angels in My Kitchen food photo from public listing",
        label: "Menu photo"
      }
    ] satisfies BusinessImage[]
  },
  platformRatings: [
    {
      source: "Google profile",
      value: "4.1",
      detail: "219 reviews"
    },
    {
      source: "Zomato delivery",
      value: "4.3",
      detail: "4,507 ratings"
    },
    {
      source: "Zomato dining",
      value: "3.8",
      detail: "600 ratings"
    },
    {
      source: "Tripadvisor",
      value: "3.9",
      detail: "46 reviews"
    },
    {
      source: "Magicpin",
      value: "4.3",
      detail: "137 visits"
    }
  ],
  menuCategories: [
    {
      name: "Classic Pastries",
      detail: "Chocolate pastry, Dutch truffle, choco truffle, pineapple pastry, coffee mocha",
      image: "/assets/google-photo-3.jpg"
    },
    {
      name: "Cakes",
      detail: "Chocolate truffle, Belgian evasion, red velvet, caramel nut, fresh cream cakes",
      image: "/assets/google-photo-5.jpg"
    },
    {
      name: "Cheesecakes",
      detail: "Blueberry cheesecake and seasonal cheesecake options",
      image: "/assets/google-photo-2.jpg"
    },
    {
      name: "Dessert Tubs",
      detail: "Single-serve tubs and chilled dessert portions",
      image: "/assets/angels-photo-1.jpg"
    },
    {
      name: "Cookies & Brownies",
      detail: "Overload brownie, chocolate chip cookies, chewy brownies",
      image: "/assets/zomato-photo-1.jpg"
    },
    {
      name: "Muffins, Tarts & Tea Cakes",
      detail: "Lemon tarts, tea cakes, muffins and baked snack formats",
      image: "/assets/zomato-photo-2.jpg"
    },
    {
      name: "Tea Time Snacks",
      detail: "Light bites, puffs, savouries and crackers",
      image: "/assets/angels-photo-2.jpg"
    },
    {
      name: "Croissants & Sandwiches",
      detail: "Croissants, sandwiches and quick cafe options",
      image: "/assets/google-photo-6.jpg"
    },
    {
      name: "Artisanal Breads",
      detail: "Focaccia, multigrain bread and bakery loaves",
      image: "/assets/google-photo-4.jpg"
    }
  ],
  popularItems: [
    {
      name: "Chocolate Truffle Cake",
      tag: "Best-selling cake",
      description: "A rich celebration cake highlighted in public coverage as one of Angels' best sellers.",
      image: "/assets/angels-photo-1.jpg"
    },
    {
      name: "Belgian Evasion Cake",
      tag: "Signature favourite",
      description: "A known Angels favourite for birthdays and gifting. Replace price and size from the current menu.",
      image: "/assets/angels-photo-2.jpg"
    },
    {
      name: "Black Forest Pastry",
      tag: "Classic pastry",
      description: "Popular pastry option mentioned in customer reviews. Add live price from outlet menu.",
      image: "/assets/angels-photo-1.jpg"
    },
    {
      name: "Blueberry Cheesecake",
      tag: "Customer pick",
      description: "Frequently recommended in public guides and reviews for dessert lovers.",
      image: "/assets/angels-photo-2.jpg"
    },
    {
      name: "Chocolate Eclairs",
      tag: "Pastry counter",
      description: "Listed across public menus and guides. Replace image with exact product shot when available.",
      image: "/assets/angels-photo-1.jpg"
    },
    {
      name: "Chocolate Brownie Mousse",
      tag: "Magicpin hit",
      description: "Listed as a hit alongside Belgian Evasion and Tiramisu in public menu descriptions.",
      image: "/assets/google-photo-5.jpg"
    },
    {
      name: "Tiramisu",
      tag: "Dessert favourite",
      description: "A popular dessert mention in public listings. Confirm current availability with the outlet.",
      image: "/assets/google-photo-3.jpg"
    },
    {
      name: "Caramel Nut Cake",
      tag: "Review mention",
      description: "Mentioned in customer reviews and menu listings as a cake option customers ask for.",
      image: "/assets/google-photo-2.jpg"
    },
    {
      name: "Custom Cakes",
      tag: "Editable service",
      description: "Add flavour, theme, weight and delivery notes for custom birthday and occasion cakes.",
      image: "/assets/angels-photo-3.jpg"
    }
  ],
  serviceOptions: [
    "Takeaway available",
    "Home delivery listed",
    "Indoor seating",
    "Breakfast, lunch and dinner service labels",
    "Vegetarian friendly",
    "AC seating"
  ],
  knownOutlets: [
    "Defence Colony",
    "Moti Bagh",
    "Rajouri Garden",
    "Greater Kailash 2",
    "Saket",
    "Mayur Vihar Phase 1",
    "Vasant Kunj",
    "Chhatarpur",
    "Sector 18 Noida",
    "Vasant Vihar",
    "Ambience Mall Gurgaon"
  ],
  pressNotes: [
    "Company profile says the first bakery and patisserie store was set up in New Friends Colony in 2003.",
    "ETRetail reported the chain had 20 outlets across Delhi-NCR at the time of acquisition coverage.",
    "Food guides mention dependable treats including brownies, lemon tarts, apple crumble pie, French hearts, cartoon pastries and cupcakes.",
    "Public menus list categories across cakes, pastries, breads, snacks, croissants, brownies, cookies and seasonal specials."
  ],
  reviews: [
    {
      name: "Ashish S",
      rating: 5,
      source: "Google",
      text: "Big fan of their cakes and pastries."
    },
    {
      name: "Raju S",
      rating: 4,
      source: "Google",
      text: "Caramel nut cake and pineapple cake lived up to the mark."
    },
    {
      name: "Pulkit A",
      rating: 5,
      source: "Google",
      text: "One of my favourite bakeries around here."
    },
    {
      name: "Hammad Qureshi",
      rating: 4,
      source: "Public dining listing",
      text: "Service was good and the cakes and pastries quality were awesome."
    },
    {
      name: "Roshan kuma",
      rating: 5,
      source: "Magicpin",
      text: "Good place for cake and cookies, quality service."
    },
    {
      name: "Chirag",
      rating: 5,
      source: "Magicpin",
      text: "Loved the quality of service, ambience, and cleanliness at this place."
    },
    {
      name: "Rini Bansal",
      rating: 5,
      source: "Magicpin",
      text: "Loved the quality of service, ambience, and taste at this place."
    }
  ],
  whyChoose: [
    "Established Delhi-NCR bakery brand since 2003",
    "Cakes, pastries, breads, puffs and desserts in one place",
    "Easy direct ordering by call or WhatsApp",
    "Custom cake options for birthdays and celebrations",
    "Local outlet trust with public rating and review history"
  ],
  process: [
    {
      title: "Choose item",
      text: "Pick a cake, pastry box, snack or custom cake idea."
    },
    {
      title: "Call or WhatsApp",
      text: "Share flavour, size, date, name message and delivery or pickup preference."
    },
    {
      title: "Confirm order",
      text: "The store confirms availability, pricing and timing."
    },
    {
      title: "Pickup or delivery",
      text: "Collect from the outlet or arrange delivery where available."
    }
  ],
  social: [
    {
      label: "Website",
      href: "https://www.angelsinmykitchen.in"
    },
    {
      label: "Google",
      href: "https://share.google/6yrcMObAVt5RLt9K1"
    }
  ],
  placeholders: [
    "Replace WhatsApp number with the exact outlet WhatsApp if different.",
    "Add current prices from the latest live menu.",
    "Add Instagram/Facebook profile links if the owner confirms official accounts.",
    "Confirm final daily timings because public listings show both 8AM and 9AM opening times.",
    "Replace gallery with owner-approved high-resolution photos and videos."
  ]
} as const;

export const whatsappHref = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
  `Hi ${business.name}, I would like to place an order.`
)}`;

export const callHref = `tel:${business.phone.replace(/[^+\d]/g, "")}`;
