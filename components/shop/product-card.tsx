import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type Product = {
  id: number;
  name: string;
  price: number;
  image?: string;
};

type ProductCardProps = {
  product: Product;
  onAddToCart?: (productId: number) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="group space-y-4 rounded-none border-zinc-200 p-0 shadow-none">
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
        <div className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-xs">New</div>
      </div>
      <div className="space-y-2 px-4 pb-4">
        <h3 className="line-clamp-2 text-sm font-medium uppercase tracking-wide text-[var(--heading-color)]">{product.name}</h3>
        <p className="text-sm font-semibold text-[var(--heading-color)]">${Number(product.price).toFixed(2)}</p>
        <Button className="w-full uppercase tracking-wide" onClick={() => onAddToCart?.(product.id)}>
          Add to cart
        </Button>
      </div>
    </Card>
  );
}
