"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { ThemeSettingsForm } from "@/components/settings/theme-settings-form";
import { useTheme } from "@/hooks/useTheme";

export default function SettingsPage() {
  const { data, updateTheme } = useTheme();

  return (
    <ProtectedRoute>
      <Container className="py-8">
        <Card className="space-y-6">
          <h1 className="text-2xl font-semibold">Theme Settings</h1>
          <ThemeSettingsForm initialValues={data} onSave={updateTheme} />
        </Card>
      </Container>
    </ProtectedRoute>
  );
}
