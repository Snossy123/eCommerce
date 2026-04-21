"use client";

import useSWR from "swr";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { apiFetch } from "@/lib/api";

type DashboardStats = {
  orders: number;
  products: number;
  revenue: number;
};

export default function DashboardPage() {
  const { data } = useSWR<DashboardStats>("/api/dashboard/stats", (path: string) => apiFetch<DashboardStats>(path));

  return (
    <ProtectedRoute>
      <Container className="space-y-6 py-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>Orders: {data?.orders ?? "-"}</Card>
          <Card>Products: {data?.products ?? "-"}</Card>
          <Card>Revenue: ${data?.revenue ?? "-"}</Card>
        </div>
        <Card>
          <Table>
            <THead>
              <TR><TH>Metric</TH><TH>Value</TH></TR>
            </THead>
            <TBody>
              <TR><TD>Orders</TD><TD>{data?.orders ?? 0}</TD></TR>
              <TR><TD>Products</TD><TD>{data?.products ?? 0}</TD></TR>
              <TR><TD>Revenue</TD><TD>${data?.revenue ?? 0}</TD></TR>
            </TBody>
          </Table>
        </Card>
      </Container>
    </ProtectedRoute>
  );
}
