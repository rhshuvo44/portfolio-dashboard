"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Check, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { THEME_ACCENTS } from "@/constants";
import { useAccent } from "@/providers/accent-provider";
import { AllSettings, ThemeAccent } from "@/types/settings";

interface ThemeSettingsFormProps {
  defaultValues: AllSettings["theme"];
  onSubmit: (values: AllSettings["theme"]) => void;
  isSubmitting?: boolean;
}

export function ThemeSettingsForm({
  defaultValues,
  onSubmit,
  isSubmitting,
}: ThemeSettingsFormProps) {
  const { theme, setTheme } = useTheme();
  const { setAccent } = useAccent();
  const [accentColor, setAccentColor] = React.useState<ThemeAccent>(defaultValues.accentColor);
  const [radius, setRadius] = React.useState(defaultValues.radius);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Theme Settings</CardTitle>
          <CardDescription>Customize the look and feel of your dashboard and portfolio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Default Mode</Label>
            <div className="grid grid-cols-3 gap-3">
              {(["light", "dark", "system"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTheme(mode)}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium capitalize transition-colors hover:bg-accent",
                    theme === mode && "border-primary bg-primary/5 text-primary"
                  )}
                >
                  {mode}
                  {theme === mode && <Check className="size-4" />}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Accent Color</Label>
            <div className="flex flex-wrap gap-3">
              {THEME_ACCENTS.map((accent) => (
                <button
                  key={accent.value}
                  type="button"
                  onClick={() => {
                    setAccentColor(accent.value);
                    setAccent(accent.value);
                  }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full border-2 transition-all",
                      accentColor === accent.value ? "border-foreground" : "border-transparent"
                    )}
                    style={{ backgroundColor: accent.hex }}
                  >
                    {accentColor === accent.value && <Check className="size-4 text-white" />}
                  </span>
                  <span className="text-xs text-muted-foreground">{accent.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Corner Radius</Label>
              <span className="text-sm text-muted-foreground">{radius.toFixed(2)}rem</span>
            </div>
            <Slider
              min={0}
              max={1.5}
              step={0.05}
              value={[radius]}
              onValueChange={(v) => setRadius(v[0])}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button
          onClick={() => onSubmit({ defaultMode: (theme as AllSettings["theme"]["defaultMode"]) ?? "system", accentColor, radius })}
          disabled={isSubmitting}
        >
          <Save className="size-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
