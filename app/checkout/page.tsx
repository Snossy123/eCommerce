"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoading(true);
    try {
      await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          customer_name: formData.get("customer_name"),
          customer_email: formData.get("customer_email"),
          payment_method: formData.get("payment_method"),
          shipping_address: formData.get("shipping_address"),
        }),
      });
      toast.success("Order created successfully");
      event.currentTarget.reset();
    } catch {
      toast.error("Failed to create order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-10">
      <h1 className="mb-8 text-3xl font-semibold">Checkout</h1>
      <form className="grid gap-8 lg:grid-cols-[2fr_1fr]" onSubmit={onSubmit}>
        <Card className="rounded-none space-y-4">
          <h2 className="text-xl font-semibold">Billing details</h2>
          <Input name="customer_name" required placeholder="Full name" />
          <Input type="email" name="customer_email" required placeholder="Email" />
          <Input name="shipping_address" required placeholder="Street address" />
          <select
            name="payment_method"
            className="h-10 w-full rounded-md border border-zinc-300 px-3 text-sm"
            defaultValue="cash"
          >
            <option value="cash">Cash on delivery</option>
            <option value="card">Card payment</option>
            <option value="bank_transfer">Bank transfer</option>
          </select>
        </Card>
        <Card className="h-fit rounded-none space-y-4">
          <h2 className="text-xl font-semibold">Your order</h2>
          <div className="flex justify-between border-b pb-2">
            <span>Subtotal</span>
            <span>$0.00</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>$0.00</span>
          </div>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Place order"}
          </Button>
        </Card>
      </form>
    </Container>
  );
}
