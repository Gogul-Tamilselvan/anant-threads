import { Link } from "@tanstack/react-router";
import { Heart, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/lib/catalog";
import { useCommerce } from "./commerce-context";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart } = useCommerce();
  const wished = wishlist.includes(product.id);
  return <article className="group min-w-0">
    <div className="relative aspect-[2/3] overflow-hidden bg-secondary">
      <Link to="/products/$slug" params={{ slug: product.slug }} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={`${product.name} ${product.fabric} ${product.category.toLowerCase()}`} width={1024} height={1536} loading="lazy" className="h-full w-full object-cover transition duration-400 group-hover:scale-[1.03] group-hover:opacity-0" />
        <img src={product.hoverImage} alt="" width={1024} height={1536} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-400 group-hover:scale-[1.03] group-hover:opacity-100" />
      </Link>
      {product.badge && <span className="absolute left-3 top-3 bg-background px-2 py-1 text-[10px] font-semibold uppercase tracking-[.14em]">{product.badge}</span>}
      <Button variant="ghost" size="icon" aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} onClick={() => toggleWishlist(product)} className="absolute right-2 top-2 bg-background/90 hover:bg-background">
        <Heart className={wished ? "fill-primary text-primary" : "text-foreground"} />
      </Button>
      <Button onClick={() => addToCart(product)} className="absolute inset-x-3 bottom-3 hidden h-11 translate-y-2 rounded-none opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 md:inline-flex"><Plus /> Quick add</Button>
    </div>
    <div className="pt-3">
      <div className="flex items-start justify-between gap-3"><Link to="/products/$slug" params={{ slug: product.slug }} className="font-medium hover:text-primary">{product.name}</Link><span className="whitespace-nowrap font-medium">{formatPrice(product.price)}</span></div>
      <p className="mt-1 text-xs text-muted-foreground">{product.category} · {product.fabric}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs"><span className="text-muted-foreground line-through">{formatPrice(product.mrp)}</span><span className="text-primary">{Math.round((1 - product.price / product.mrp) * 100)}% off</span><span className="ml-auto flex items-center gap-1"><Star className="size-3 fill-accent text-accent" /> {product.rating} ({product.reviews})</span></div>
      <Button onClick={() => addToCart(product)} variant="outline" className="mt-3 h-10 w-full rounded-none md:hidden">Quick add</Button>
    </div>
  </article>;
}
