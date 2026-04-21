"use client";

import useSWR from "swr";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { apiFetch } from "@/lib/api";

type CartItem = {
  id: number;
  name: string;
  quantity: number;
  price: number;
};

type CartResponse = {
  data: CartItem[];
};

export default function CartPage() {
  const { data } = useSWR<CartResponse>("/api/cart", (path: string) => apiFetch<CartResponse>(path));
  const items = data?.data ?? [];
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Container className="py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Shopping Cart</h1>
        <Badge>{items.length} items</Badge>
      </div>
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <Card className="rounded-none">
          <Table>
            <THead>
              <TR><TH>Product</TH><TH>Qty</TH><TH>Price</TH></TR>
            </THead>
            <TBody>
              {items.map((item) => (
                <TR key={item.id}>
                  <TD>{item.name}</TD>
                  <TD>{item.quantity}</TD>
                  <TD>${Number(item.price).toFixed(2)}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
        <Card className="h-fit rounded-none space-y-4">
          <h2 className="text-xl font-semibold">Cart totals</h2>
          <div className="flex justify-between border-b pb-2">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <Link href="/checkout"><Button className="w-full">Proceed to checkout</Button></Link>
        </Card>
      </div>
    </Container>
  );
}
