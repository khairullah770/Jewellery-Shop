import type {
  CategoryItem,
  CollectionItem,
  ProductItem,
  TestimonialItem,
} from "@/types";

export const categories: CategoryItem[] = [
  {
    name: "Rings",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Necklaces",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Earrings",
    image:
      "https://images.unsplash.com/photo-1617038220312-9b3f003f1f6a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Bracelets",
    image:
      "https://images.unsplash.com/photo-1617038220314-4d0b5a6069fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Watches",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Bridal Collection",
    image:
      "https://images.unsplash.com/photo-1610186596258-0e65ef4f0c1b?auto=format&fit=crop&w=900&q=80",
  },
];

export const collections: CollectionItem[] = [
  {
    name: "Heritage Gold",
    slug: "heritage-gold",
    label: "Timeless heirlooms",
    description:
      "Statement silhouettes with warm gold tones and handcrafted details.",
    image:
      "https://images.unsplash.com/photo-1522656337953-4e3f7b2d6b76?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Bridal Radiance",
    slug: "bridal-radiance",
    label: "Wedding icons",
    description:
      "Refined bridal pieces designed for luminous ceremonies and forever keepsakes.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce0e8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Contemporary Icons",
    slug: "contemporary-icons",
    label: "Modern luxury",
    description:
      "Minimal pieces with architectural edges and a modern editorial feel.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce0e8?auto=format&fit=crop&w=1200&q=80",
  },
];

export const products: ProductItem[] = [
  {
    name: "Aurora Solitaire Ring",
    slug: "aurora-solitaire-ring",
    description:
      "A luminous solitaire ring with pavé shoulders and a clean, timeless silhouette.",
    price: 1890,
    category: "Rings",
    subcategory: "Rings",
    material: "18k yellow gold, diamond",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 12,
    featured: true,
  },
  {
    name: "Imperial Drop Necklace",
    slug: "imperial-drop-necklace",
    description:
      "A sculpted necklace with soft movement and a flattering neckline drape.",
    price: 2640,
    category: "Necklaces",
    subcategory: "Necklace",
    material: "18k gold vermeil, cultured pearls",
    images: [
      "https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 7,
    featured: true,
  },
  {
    name: "Celeste Pearl Earrings",
    slug: "celeste-pearl-earrings",
    description:
      "Elegant drop earrings that balance softness, shine, and striking presence.",
    price: 980,
    category: "Earrings",
    subcategory: "Earrings",
    material: "Sterling silver, freshwater pearls",
    images: [
      "https://images.unsplash.com/photo-1617038220312-9b3f003f1f6a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617038220314-4d0b5a6069fa?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 18,
    featured: false,
  },
  {
    name: "Monarch Tennis Bracelet",
    slug: "monarch-tennis-bracelet",
    description:
      "A radiant line bracelet designed to layer beautifully or stand alone.",
    price: 2140,
    category: "Bracelets",
    subcategory: "Bracelets",
    material: "18k white gold, lab-grown diamonds",
    images: [
      "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617038220314-4d0b5a6069fa?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 9,
    featured: true,
  },
  {
    name: "Regent Chronograph",
    slug: "regent-chronograph",
    description:
      "A watch with architectural lines, polished accents, and a luxury finish.",
    price: 3580,
    category: "Watches",
    subcategory: "Watches",
    material: "Stainless steel, sapphire crystal",
    images: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 5,
    featured: false,
  },
  {
    name: "Bridal Halo Set",
    slug: "bridal-halo-set",
    description:
      "A complete bridal set with a romantic glow and matching accents.",
    price: 4990,
    category: "Bridal Collection",
    subcategory: "Bridal Collection",
    material: "Platinum, diamonds, pearl accents",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1610186596258-0e65ef4f0c1b?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 3,
    featured: true,
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Amelia Sterling",
    role: "Bride & collector",
    quote:
      "The craftsmanship is exceptional. Every piece feels curated, quiet, and undeniably luxurious.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Daniel Hart",
    role: "Private client",
    quote:
      "The presentation and service feel like a high-end boutique. It is exactly the level of polish I wanted.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Sofia Lane",
    role: "Stylist",
    quote:
      "The collection edits are elegant and modern. It feels like a luxury brand with a clear point of view.",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=500&q=80",
  },
];

export const featuredProducts = products.filter((product) => product.featured);
export const newArrivals = [...products].slice(0, 4);
export const bestSellers = [...products].slice(1, 5);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(category: string, slug: string) {
  return products
    .filter((product) => product.category === category && product.slug !== slug)
    .slice(0, 3);
}
