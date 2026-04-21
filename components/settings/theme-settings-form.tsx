"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ThemeSettings } from "@/lib/theme";

type ThemeSettingsFormProps = {
  initialValues?: ThemeSettings;
  onSave: (payload: FormData) => Promise<unknown>;
};

export function ThemeSettingsForm({ initialValues, onSave }: ThemeSettingsFormProps) {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoading(true);
    try {
      await onSave(formData);
      toast.success("Theme settings saved");
    } catch {
      toast.error("Failed to save theme");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
      <Input name="theme_color" type="color" defaultValue={initialValues?.theme_color ?? "#C32929"} />
      <Input name="theme_hover" type="color" defaultValue={initialValues?.theme_hover ?? "#992020"} />
      <Input name="text_color" type="color" defaultValue={initialValues?.text_color ?? "#767676"} />
      <Input name="link_color" type="color" defaultValue={initialValues?.link_color ?? "#222222"} />
      <Input name="heading_color" type="color" defaultValue={initialValues?.heading_color ?? "#222222"} />
      <Input name="font_main" placeholder="Main font" defaultValue={initialValues?.font_main ?? "Jost, sans-serif"} />
      <Input name="font_heading" placeholder="Heading font" defaultValue={initialValues?.font_heading ?? "Jost, sans-serif"} />
      <Input name="logo" type="file" accept="image/*" className="md:col-span-2" />
      <div className="md:col-span-2">
        <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save Theme"}</Button>
      </div>
    </form>
  );
}
