import { Container } from "@/components/layout/container";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-zinc-50 py-12">
      <Container className="grid gap-8 text-sm text-zinc-600 md:grid-cols-4">
        <div>
          <h4 className="mb-3 text-base font-semibold text-zinc-900">Uomo</h4>
          <p>Modern ecommerce storefront inspired by the Uomo theme.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-zinc-900">Shop</h4>
          <div className="space-y-2">
            <Link href="/shop" className="block">All Products</Link>
            <Link href="/cart" className="block">Cart</Link>
            <Link href="/checkout" className="block">Checkout</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-zinc-900">Account</h4>
          <div className="space-y-2">
            <Link href="/login" className="block">Login</Link>
            <Link href="/dashboard" className="block">Dashboard</Link>
            <Link href="/settings" className="block">Theme Settings</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-zinc-900">Support</h4>
          <p>Need help? Reach support@senso-erp.local</p>
        </div>
      </Container>
      <Container className="mt-8 border-t pt-4 text-xs text-zinc-500">
        Copyright {new Date().getFullYear()} Uomo Storefront.
      </Container>
    </footer>
  );
}
