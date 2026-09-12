import hero from "@/assets/kira-hero.jpg";
import indigo from "@/assets/kira-indigo.jpg";
import rangrez from "@/assets/kira-rangrez.jpg";
import chandni from "@/assets/kira-chandni.jpg";
import terracotta from "@/assets/kira-terracotta.jpg";
import blouse from "@/assets/kira-blouse.jpg";
import accessories from "@/assets/kira-accessories.jpg";
import craft from "@/assets/kira-craft.jpg";

export const imagery = { hero, indigo, rangrez, chandni, terracotta, blouse, accessories, craft };

export type Product = {
  id: string; slug: string; name: string; category: string; collection: string; fabric: string;
  colour: string; price: number; mrp: number; rating: number; reviews: number; badge: string | undefined;
  image: string; hoverImage: string; description: string; sizes: string[]; stock: number; sku: string;
};

const base = [
  ["moonlit-garden", "Moonlit Garden", "Sarees", "New Arrivals", "Mul Cotton", "Oxblood", 4900, 6200, 4.8, 124, "NEW", hero, rangrez, 5],
  ["neel-katha", "Neel Katha", "Sarees", "Bestsellers", "Handwoven Linen", "Indigo", 5600, 6900, 4.9, 208, "BESTSELLER", indigo, hero, 8],
  ["rangrez", "Rangrez", "Sarees", "New Arrivals", "Mul Cotton", "Rose", 4200, 5200, 4.7, 86, "NEW", rangrez, terracotta, 12],
  ["chandni", "Chandni", "Sarees", "Wedding Edit", "Organza Silk", "Ivory", 8900, 10400, 4.9, 71, "LIMITED", chandni, blouse, 3],
  ["terracotta-bloom", "Terracotta Bloom", "Sarees", "Bestsellers", "Chanderi Silk", "Terracotta", 7200, 8500, 4.8, 155, "BESTSELLER", terracotta, rangrez, 6],
  ["meher-blouse", "Meher Blouse", "Blouses", "New Arrivals", "Embroidered Silk", "Oxblood", 2900, 3400, 4.7, 48, "NEW", blouse, chandni, 14],
  ["noor-potli", "Noor Potli", "Accessories", "Festive Edit", "Velvet & Zari", "Oxblood", 2400, 2900, 4.6, 38, undefined, accessories, blouse, 9],
  ["monsoon-muse", "Monsoon Muse", "Women", "Ready to Wear", "Soft Linen", "Indigo", 6400, 7600, 4.8, 63, "NEW", indigo, terracotta, 4],
] as const;

export const products: Product[] = base.map((p, index) => ({
  id: `KIR-${String(index + 1).padStart(3, "0")}`, slug: p[0], name: p[1], category: p[2], collection: p[3],
  fabric: p[4], colour: p[5], price: p[6], mrp: p[7], rating: p[8], reviews: p[9], badge: p[10],
  image: p[11], hoverImage: p[12], stock: p[13], sku: `KR-${2401 + index}`,
  description: "A considered expression of Indian craft, shaped for modern rituals and everyday movement.",
  sizes: p[2] === "Blouses" || p[2] === "Women" ? ["XS", "S", "M", "L", "XL", "XXL"] : ["One Size"],
}));

export const categories = [
  { name: "Sarees", slug: "sarees", image: indigo, note: "Drapes with a modern rhythm" },
  { name: "Blouses", slug: "blouses", image: blouse, note: "Sculpted details, made to pair" },
  { name: "Ready to Wear", slug: "women", image: terracotta, note: "Effortless forms for every day" },
  { name: "Accessories", slug: "accessories", image: accessories, note: "The finishing touch" },
  { name: "New Arrivals", slug: "new-arrivals", image: rangrez, note: "Fresh from our ateliers" },
  { name: "Bestsellers", slug: "bestsellers", image: chandni, note: "Most loved, for good reason" },
];

export const navGroups = {
  SAREES: ["All Sarees", "New Arrivals", "Bestsellers", "Ready to Wear", "Handloom", "Cotton", "Silk", "Linen", "Organza", "Festive Sarees", "Wedding Sarees", "Office Wear", "Everyday Sarees"],
  BLOUSES: ["All Blouses", "New Arrivals", "Bestsellers", "Ready to Wear", "Embroidered", "Printed", "Sleeveless", "Full Sleeve", "Party Wear"],
  WOMEN: ["Dresses", "Kurta Sets", "Co-ords", "Shirts", "Jackets", "Dupattas", "Trousers", "Ready-to-Wear"],
  ACCESSORIES: ["Jewellery", "Bags", "Shoes", "Hair Accessories", "Brooches", "Belts", "Scarves"],
};

export const occasions = ["Everyday", "Work", "Festive", "Wedding", "Party", "Vacation"];
export const fabrics = ["Cotton", "Linen", "Silk", "Organza", "Mul", "Chanderi"];
export const announcements = ["FREE SHIPPING ON ORDERS ABOVE ₹1999", "COD AVAILABLE ACROSS INDIA", "NEW COLLECTION — SHOP NOW"];
export const formatPrice = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
