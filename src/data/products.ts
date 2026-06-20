/**
 * ============================================================================
 *  PRODUCT CATALOG — this is the ONLY file you edit to manage products.
 * ============================================================================
 *  To ADD a product:    copy a block below, paste it, and change the values.
 *  To EDIT a product:    change the text/number inline.
 *  To REMOVE a product:  delete its block.
 *  To FEATURE on home:   set `featured: true` (shows in "Popular picks").
 *
 *  Fields explained:
 *   - id        unique string, no spaces (used internally)
 *   - name      product title shown on the card
 *   - category  must match one of the CATEGORIES values below
 *   - price     number in dollars (e.g. 24.99)
 *   - emoji     shown on the card when no `image` is set — pick any emoji
 *   - image     OPTIONAL photo URL. Leave out to use the emoji placeholder.
 *   - description short sentence shown under the title
 *   - badge     OPTIONAL label: "Bestseller" | "New" | "Sale" | "" (none)
 *   - inStock   true/false — out-of-stock products show a greyed badge
 *   - featured  true to show on the homepage "Popular picks" section
 */

export type Category = "Dogs" | "Cats" | "Birds" | "Fish" | "Small Pets";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  emoji: string;
  image?: string;
  description: string;
  badge?: "Bestseller" | "New" | "Sale" | "";
  inStock: boolean;
  featured?: boolean;
};

/** Category filter buttons on the Products page (order matters). */
export const CATEGORIES: Category[] = ["Dogs", "Cats", "Birds", "Fish", "Small Pets"];

/**
 * Default artwork shown on a product card when it has no `image` of its own.
 * These are self-hosted SVG illustrations in /public/products — swap them or
 * set a product's `image` field to use a real photo instead.
 */
export const categoryArt: Record<Category, string> = {
  Dogs: "/products/dogs.svg",
  Cats: "/products/cats.svg",
  Birds: "/products/birds.svg",
  Fish: "/products/fish.svg",
  "Small Pets": "/products/small-pets.svg",
};

export const products: Product[] = [
  {
    id: "premium-dog-food",
    name: "Premium Grain-Free Dog Food",
    category: "Dogs",
    price: 42.99,
    emoji: "🦴",
    description: "High-protein, grain-free kibble for adult dogs of all breeds.",
    badge: "Bestseller",
    inStock: true,
    featured: true,
  },
  {
    id: "chew-toy-bundle",
    name: "Indestructible Chew Toy Bundle",
    category: "Dogs",
    price: 18.5,
    emoji: "🧸",
    description: "A 3-pack of durable rubber toys that survive even power chewers.",
    badge: "Sale",
    inStock: true,
    featured: true,
  },
  {
    id: "cozy-dog-bed",
    name: "Orthopedic Cozy Dog Bed",
    category: "Dogs",
    price: 64.0,
    emoji: "🛏️",
    description: "Memory-foam bed that supports joints — perfect for older dogs.",
    inStock: true,
  },
  {
    id: "salmon-cat-food",
    name: "Wild Salmon Cat Food",
    category: "Cats",
    price: 29.99,
    emoji: "🐟",
    description: "Grain-free wet food rich in omega-3 for a shiny coat.",
    badge: "Bestseller",
    inStock: true,
    featured: true,
  },
  {
    id: "scratching-tower",
    name: "Deluxe Cat Scratching Tower",
    category: "Cats",
    price: 89.99,
    emoji: "🏰",
    description: "Multi-level tower with sisal posts and a cozy perch on top.",
    badge: "New",
    inStock: true,
    featured: true,
  },
  {
    id: "feather-wand",
    name: "Interactive Feather Wand",
    category: "Cats",
    price: 9.99,
    emoji: "🪶",
    description: "Keeps indoor cats active and entertained for hours.",
    inStock: true,
  },
  {
    id: "parrot-seed-mix",
    name: "Tropical Parrot Seed Mix",
    category: "Birds",
    price: 16.25,
    emoji: "🦜",
    description: "Vitamin-fortified blend of seeds, nuts, and dried fruit.",
    inStock: true,
  },
  {
    id: "bird-cage-deluxe",
    name: "Spacious Deluxe Bird Cage",
    category: "Birds",
    price: 124.0,
    emoji: "🪺",
    description: "Roomy powder-coated cage with perches and feeding stations.",
    badge: "New",
    inStock: false,
  },
  {
    id: "aquarium-starter",
    name: "20-Gallon Aquarium Starter Kit",
    category: "Fish",
    price: 109.99,
    emoji: "🐠",
    description: "Everything you need to start: tank, filter, light, and heater.",
    badge: "Bestseller",
    inStock: true,
    featured: true,
  },
  {
    id: "tropical-flakes",
    name: "Tropical Fish Flakes",
    category: "Fish",
    price: 7.49,
    emoji: "🐡",
    description: "Daily staple flake food for vibrant, healthy tropical fish.",
    inStock: true,
  },
  {
    id: "hamster-habitat",
    name: "Adventure Hamster Habitat",
    category: "Small Pets",
    price: 49.99,
    emoji: "🐹",
    description: "Tunnels, a wheel, and a hideout for endless small-pet fun.",
    badge: "Sale",
    inStock: true,
  },
  {
    id: "rabbit-hay-bundle",
    name: "Timothy Hay Bundle",
    category: "Small Pets",
    price: 12.99,
    emoji: "🐰",
    description: "Fresh, fiber-rich hay for rabbits, guinea pigs, and chinchillas.",
    inStock: true,
  },
];

/** Convenience helper used by the homepage to show featured products. */
export const featuredProducts = products.filter((p) => p.featured);
