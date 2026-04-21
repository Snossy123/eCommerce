import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <section className="border-b bg-zinc-100">
        <Container className="grid min-h-[520px] items-center gap-8 py-16 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-zinc-500">New Collection 2026</p>
            <h1 className="mb-6 text-5xl font-semibold leading-tight">Design-Driven Modern Store</h1>
            <p className="mb-8 max-w-lg text-zinc-600">Build your storefront with premium layout inspired by Uomo and connected to your ERP workflows.</p>
            <div className="flex gap-3">
              <Link href="/shop"><Button>Shop Now</Button></Link>
              <Link href="/dashboard"><Button variant="outline">Admin</Button></Link>
            </div>
          </div>
          <div className="aspect-[4/5] bg-white" />
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <h2 className="uomo-section-title">Shop by Category</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="aspect-[4/3] bg-zinc-100 p-6">Fashion</div>
            <div className="aspect-[4/3] bg-zinc-100 p-6">Accessories</div>
            <div className="aspect-[4/3] bg-zinc-100 p-6">Lifestyle</div>
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <div className="flex items-center justify-between">
            <h2 className="uomo-section-title mb-0">Featured Products</h2>
            <Link href="/shop" className="text-sm uppercase tracking-wide">View all</Link>
          </div>
          <div className="mt-8 uomo-grid-products">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="space-y-3">
                <div className="aspect-[4/5] bg-zinc-100" />
                <p className="text-sm uppercase tracking-wide">Featured Item {idx + 1}</p>
                <p className="font-semibold">$99.00</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
