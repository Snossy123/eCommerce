"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

export function Header() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header>
      <div className="uomo-topbar">
        <Container className="flex h-10 items-center justify-between text-zinc-500">
          <span>Free shipping for orders over $99</span>
          <div className="flex items-center gap-4">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/settings">Theme Settings</Link>
          </div>
        </Container>
      </div>
      <div className="uomo-main-header">
        <Container className="flex h-20 items-center justify-between">
          <Link href="/" className="text-2xl font-semibold tracking-wide">Uomo</Link>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/checkout">Checkout</Link>
          </nav>
          <div className="flex items-center gap-2">
            {!isAuthenticated ? (
              <Link href="/login"><Button>Login</Button></Link>
            ) : (
              <Button variant="outline" onClick={logout}>Logout</Button>
            )}
          </div>
        </Container>
      </div>
    </header>
  );
}
