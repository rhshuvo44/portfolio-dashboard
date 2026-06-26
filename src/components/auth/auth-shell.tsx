"use client";

import { APP_NAME } from "@/constants";
import { motion } from "framer-motion";
import { LayoutDashboard } from "lucide-react";

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="mb-8 flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LayoutDashboard className="size-5" />
            </div>
            <span className="text-lg font-semibold">{APP_NAME}</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>

          <div className="mt-8">{children}</div>
        </motion.div>
      </div>

      <div className="relative hidden overflow-hidden bg-primary lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-violet-700/80" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 0, transparent 25%), radial-gradient(circle at 80% 70%, white 0, transparent 20%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative flex h-full flex-col items-start justify-end gap-4 p-16 text-primary-foreground"
        >
          <blockquote className="max-w-md text-2xl font-medium leading-snug">
            &ldquo;Manage every section of your portfolio from a single, beautiful
            dashboard.&rdquo;
          </blockquote>
          <p className="text-sm text-primary-foreground/70">
            Profile · Skills · Projects · Experience · Blogs · Testimonials
          </p>
        </motion.div>
      </div>
    </div>
  );
}
