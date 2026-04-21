"use client";

import useSWR from "swr";
import { toast } from "sonner";
import { Container } from "@/components/layout/container";
import { Product, ProductCard } from "@/components/shop/product-card";
import { apiFetch } from "@/lib/api";

type ProductResponse = {
  data: Product[];
};

export default function ShopPage() {
  const { data } = useSWR<ProductResponse>("/api/products", (path: string) => apiFetch<ProductResponse>(path));
  const products = data?.data ?? [];

  const addToCart = async (productId: number) => {
    try {
      await apiFetch("/api/cart", {
        method: "POST",
        body: JSON.stringify({ product_id: productId, quantity: 1 }),
      });
      toast.success("Product added to cart");
    } catch {
      toast.error("Failed to add product");
    }
  };

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <h1 className="text-3xl font-semibold">Shop</h1>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-zinc-500">{products.length} products</span>
          <select className="h-10 rounded border px-3">
            <option>Default sorting</option>
            <option>Sort by latest</option>
            <option>Sort by price</option>
          </select>
        </div>
      </div>
      <div className="uomo-grid-products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
      <div className="mt-10 flex justify-center gap-2">
        <button className="h-10 w-10 border bg-white text-sm">1</button>
        <button className="h-10 w-10 border bg-white text-sm">2</button>
        <button className="h-10 w-10 border bg-white text-sm">3</button>
      </div>
    </Container>
  );
}
