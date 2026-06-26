"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value?: string;
  onChange: (file: File | null, previewUrl: string | null) => void;
  isUploading?: boolean;
  shape?: "square" | "circle" | "wide";
  className?: string;
  hint?: string;
}

export function ImageUpload({
  value,
  onChange,
  isUploading = false,
  shape = "square",
  className,
  hint = "PNG, JPG or WEBP (max 5MB)",
}: ImageUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleFile = React.useCallback(
    (file: File | undefined) => {
      if (!file) return;
      if (!file.type.startsWith("image/")) return;
      const previewUrl = URL.createObjectURL(file);
      onChange(file, previewUrl);
    },
    [onChange]
  );

  return (
    <div className={cn("space-y-2", className)}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "group relative flex cursor-pointer items-center justify-center overflow-hidden border-2 border-dashed bg-muted/40 transition-colors hover:border-primary/50",
          isDragging && "border-primary bg-primary/5",
          shape === "circle" && "size-28 rounded-full",
          shape === "square" && "size-32 rounded-lg",
          shape === "wide" && "h-40 w-full rounded-lg"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        {isUploading ? (
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        ) : value ? (
          <>
            <Image
              src={value}
              alt="Uploaded preview"
              fill
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 hidden items-center justify-center bg-black/50 group-hover:flex">
              <ImagePlus className="size-5 text-white" />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange(null, null);
              }}
              className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
            >
              <X className="size-3" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-1 px-2 text-center">
            <ImagePlus className="size-5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Click or drag to upload</span>
          </div>
        )}
      </div>
      <p className="text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

export function FileUploadButton({
  value,
  onChange,
  isUploading,
  accept = "application/pdf",
  label = "Upload file",
}: {
  value?: string;
  onChange: (file: File | null, previewUrl: string | null) => void;
  isUploading?: boolean;
  accept?: string;
  label?: string;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-3">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onChange(file, URL.createObjectURL(file));
        }}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => inputRef.current?.click()}
        disabled={isUploading}
      >
        {isUploading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <ImagePlus className="size-4" />
        )}
        {label}
      </Button>
      {value && (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:underline"
        >
          View current file
        </a>
      )}
    </div>
  );
}
