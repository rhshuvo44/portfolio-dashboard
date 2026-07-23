"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Check, Moon, Paintbrush, Sun, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { THEME_ACCENTS } from "@/constants";
import { useAccent } from "@/providers/accent-provider";

const MODES = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Paintbrush },
] as const;

export function ThemeCustomizer() {
  const { theme, setTheme } = useTheme();
  const { accent, setAccent } = useAccent();
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard SSR-safe mount detection
  React.useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 size-10 rounded-full shadow-lg"
        aria-label="Theme customizer"
      >
        <Paintbrush className="size-4.5" />
      </Button>

      {open && (
        <div className="fixed bottom-20 right-4 z-50 w-72 rounded-lg border bg-card p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Theme Customizer</h3>
            <Button variant="ghost" size="icon" className="size-6" onClick={() => setOpen(false)}>
              <X className="size-3.5" />
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">MODE</p>
              <div className="flex gap-1.5">
                {MODES.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setTheme(m.value)}
                    className={cn(
                      "flex flex-1 items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors hover:bg-accent",
                      theme === m.value && "border-primary bg-primary/5 text-primary"
                    )}
                  >
                    <m.icon className="size-3.5" />
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">ACCENT</p>
              <div className="flex gap-2">
                {THEME_ACCENTS.map((a) => (
                  <button
                    key={a.value}
                    type="button"
                    onClick={() => setAccent(a.value)}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full border-2 transition-all",
                      accent === a.value ? "border-foreground" : "border-transparent"
                    )}
                    style={{ backgroundColor: a.hex }}
                    title={a.label}
                  >
                    {accent === a.value && <Check className="size-4 text-white" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
