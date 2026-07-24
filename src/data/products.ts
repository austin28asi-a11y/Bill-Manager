export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  subcategory: string;
  description: string;
  price: number;
  seoKeywords: string[];
  targetAudience: string;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const products: Product[] = [
  {
    id: 1,
    name: "Mushroom Table Lamp",
    slug: slugify("Mushroom Table Lamp"),
    category: "Home Decor",
    subcategory: "Lighting",
    description:
      "Bring enchanted forest vibes into any room with this whimsical mushroom-shaped table lamp. Its warm, diffused glow creates the perfect cozy ambiance for bedrooms, dorms, or reading nooks.",
    price: 29.99,
    seoKeywords: ["mushroom lamp", "cottagecore room decor", "aesthetic bedside lamp"],
    targetAudience: "Gen Z women (16-28), college students, first-apartment renters, aesthetic content creators",
  },
  {
    id: 2,
    name: "Abstract Wavy Mirror",
    slug: slugify("Abstract Wavy Mirror"),
    category: "Home Decor",
    subcategory: "Wall Decor",
    description:
      "Break free from boring rectangles with this sculptural wavy mirror that doubles as wall art. Lightweight and easy to hang.",
    price: 39.99,
    seoKeywords: ["wavy mirror", "aesthetic wall mirror", "trendy room decor"],
    targetAudience: "Young women (18-35), interior design enthusiasts, renters, content creators",
  },
  {
    id: 3,
    name: "Magnetic Phone Wallet Stand",
    slug: slugify("Magnetic Phone Wallet Stand"),
    category: "Tech Accessories",
    subcategory: "Phone Accessories",
    description:
      "The ultimate minimalist EDC — a sleek magnetic wallet holding 2-3 cards that converts into a phone stand.",
    price: 19.99,
    seoKeywords: ["magnetic phone wallet", "magnetic wallet stand", "phone card holder"],
    targetAudience: "Millennials and Gen Z (20-40), minimalists, travelers, iPhone users",
  },
  {
    id: 4,
    name: "Chunky Y2K Resin Ring Set",
    slug: slugify("Chunky Y2K Resin Ring Set"),
    category: "Fashion Accessories",
    subcategory: "Jewelry",
    description:
      "Channel 2000s nostalgia with bold, colorful resin rings. Stack for impact or wear solo.",
    price: 14.99,
    seoKeywords: ["Y2K rings", "chunky resin ring set", "90s aesthetic jewelry"],
    targetAudience: "Gen Z women (14-25), festival-goers, Depop/Poshmark shoppers",
  },
  {
    id: 5,
    name: "Retro Mini Bluetooth Speaker",
    slug: slugify("Retro Mini Bluetooth Speaker"),
    category: "Tech Gadgets",
    subcategory: "Audio",
    description:
      "Retro charm meets modern sound in a compact Bluetooth speaker styled like a classic boombox.",
    price: 34.99,
    seoKeywords: ["retro bluetooth speaker", "vintage radio speaker", "mini boombox bluetooth"],
    targetAudience: "Nostalgic Millennials (25-45), music lovers, students, gift shoppers",
  },
  {
    id: 6,
    name: "Interactive Dog Puzzle Toy",
    slug: slugify("Interactive Dog Puzzle Toy"),
    category: "Pet Products",
    subcategory: "Dog Enrichment",
    description:
      "Turn mealtime into brain time with a multi-compartment puzzle toy that challenges your dog.",
    price: 17.99,
    seoKeywords: ["dog puzzle toy", "interactive dog enrichment", "snuffle mat for dogs"],
    targetAudience: "Dog owners (25-45), high-energy breed owners, apartment dwellers, remote workers",
  },
  {
    id: 7,
    name: "Aesthetic Cat Water Fountain",
    slug: slugify("Aesthetic Cat Water Fountain"),
    category: "Pet Products",
    subcategory: "Cat Wellness",
    description:
      "Whisper-quiet stylish water fountain with circulating filtration in minimalist ceramic design.",
    price: 32.99,
    seoKeywords: ["cat water fountain", "ceramic cat fountain", "pet hydration station"],
    targetAudience: "Cat owners (22-45), wellness-focused pet parents, multi-cat households",
  },
  {
    id: 8,
    name: "Gua Sha & Facial Roller Set",
    slug: slugify("Gua Sha & Facial Roller Set"),
    category: "Wellness",
    subcategory: "Skincare Tools",
    description:
      "Premium rose quartz gua sha and facial roller duo with guided routine card.",
    price: 18.99,
    seoKeywords: ["gua sha set", "jade roller and gua sha", "facial massage tools"],
    targetAudience: "Women (18-45), skincare enthusiasts, wellness gift shoppers",
  },
  {
    id: 9,
    name: "Aesthetic Aromatherapy Diffuser",
    slug: slugify("Aesthetic Aromatherapy Diffuser"),
    category: "Wellness",
    subcategory: "Aromatherapy",
    description:
      "Ceramic ultrasonic diffuser that looks like pottery. Adjustable mist, warm LED glow, whisper-quiet.",
    price: 37.99,
    seoKeywords: ["aesthetic diffuser", "essential oil diffuser", "boho room humidifier"],
    targetAudience: "Remote workers (25-40), wellness practitioners, yoga enthusiasts, gift shoppers",
  },
  {
    id: 10,
    name: "Oversized Graphic Tee",
    slug: slugify("Oversized Graphic Tee"),
    category: "Fashion",
    subcategory: "Tops",
    description:
      "The perfect slouchy-fit tee in heavyweight cotton with a lived-in feel and curated graphic.",
    price: 24.99,
    seoKeywords: ["oversized graphic tee", "streetwear t-shirt", "vintage style t-shirt"],
    targetAudience: "Gen Z and younger Millennials (16-30), streetwear fans, casual fashion shoppers",
  },
  {
    id: 11,
    name: "Pickleball Accessory Kit",
    slug: slugify("Pickleball Accessory Kit"),
    category: "Sports & Outdoors",
    subcategory: "Pickleball",
    description:
      "Paddle cover, high-visibility outdoor balls, and microfiber sweat towel in one stylish kit.",
    price: 24.99,
    seoKeywords: ["pickleball accessories", "pickleball gift set", "pickleball paddle cover"],
    targetAudience: "Pickleball players (30-65+), active adults, recreational sports enthusiasts",
  },
  {
    id: 12,
    name: "LED Neon Sign",
    slug: slugify("LED Neon Sign"),
    category: "Home Decor",
    subcategory: "Lighting",
    description:
      "Customizable LED neon sign — energy-efficient, cool to the touch, dimmable. Dorm to gaming setup.",
    price: 44.99,
    seoKeywords: ["LED neon sign", "custom neon light", "aesthetic room light"],
    targetAudience: "Gen Z (14-28), gamers, content creators, dorm residents, gift buyers",
  },
  {
    id: 13,
    name: "Shoe Charm Variety Pack",
    slug: slugify("Shoe Charm Variety Pack"),
    category: "Fashion Accessories",
    subcategory: "Shoe Accessories",
    description:
      "Mega pack of colorful, quirky shoe charms compatible with popular clog-style shoes. Mix, match, and change your vibe as often as your mood.",
    price: 11.99,
    seoKeywords: ["shoe charms", "clog shoe accessories", "decorative shoe charms"],
    targetAudience: "Clog shoe wearers (8-35+), kids and teens, festival attendees, healthcare workers",
  },
  {
    id: 14,
    name: "Smart Posture Corrector Device",
    slug: slugify("Smart Posture Corrector Device"),
    category: "Wellness",
    subcategory: "Wearable Tech",
    description:
      "Discreet wearable that vibrates when you slouch. Companion app tracks progress. Fits under clothes.",
    price: 39.99,
    seoKeywords: ["posture corrector device", "smart posture trainer", "back posture wearable"],
    targetAudience: "Remote workers (25-55), office professionals, fitness-conscious consumers",
  },
  {
    id: 15,
    name: "Magnetic Phone Cooling Fan",
    slug: slugify("Magnetic Phone Cooling Fan"),
    category: "Tech Gadgets",
    subcategory: "Mobile Gaming",
    description:
      "Ultra-quiet magnetic cooling fan drops device temp by up to 15°F. Game longer, stream smoother.",
    price: 24.99,
    seoKeywords: ["phone cooling fan", "magnetic phone cooler", "mobile gaming accessories"],
    targetAudience: "Mobile gamers (16-30), content streamers, tech enthusiasts",
  },
  {
    id: 16,
    name: "Funny Canvas Tote Bag",
    slug: slugify("Funny Canvas Tote Bag"),
    category: "Fashion Accessories",
    subcategory: "Bags",
    description:
      "Heavyweight canvas tote with witty design. Roomy enough for groceries, gym, or laptop.",
    price: 19.99,
    seoKeywords: ["funny tote bag", "canvas tote bag", "aesthetic tote bag"],
    targetAudience: "Gen Z and Millennials (18-35), book lovers, grocery shoppers, beach-goers",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getTrendingProducts(): Product[] {
  // Return top 8 products for the homepage
  return products.slice(0, 8);
}
