/**
 * Generates self-contained placeholder images as inline SVG data URIs.
 * No network requests, no external image services - works fully offline
 * and inside any sandboxed environment.
 */

const PALETTE = [
  ["#6366f1", "#818cf8"], // indigo
  ["#0ea5e9", "#38bdf8"], // sky
  ["#10b981", "#34d399"], // emerald
  ["#f59e0b", "#fbbf24"], // amber
  ["#f43f5e", "#fb7185"], // rose
  ["#8b5cf6", "#a78bfa"], // violet
  ["#14b8a6", "#2dd4bf"], // teal
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function svgToDataUri(svg: string): string {
  // Use unencoded UTF-8 SVG inline; browsers support `data:image/svg+xml;utf8,`
  // but base64 is safer for special characters across all consumers (e.g. next/image).
  if (typeof window !== "undefined" && typeof window.btoa === "function") {
    return `data:image/svg+xml;base64,${window.btoa(unescape(encodeURIComponent(svg)))}`;
  }
  // Fallback (SSR / Node): Buffer is available
  const base64 =
    typeof Buffer !== "undefined" ? Buffer.from(svg, "utf-8").toString("base64") : "";
  return `data:image/svg+xml;base64,${base64}`;
}

/**
 * Generates an avatar placeholder: colored circle/rounded-square background
 * with the person's initials. Deterministic based on the seed string, so
 * the same name always gets the same color.
 */
export function generateAvatarPlaceholder(seed: string, size = 200): string {
  const [colorA, colorB] = PALETTE[hashString(seed) % PALETTE.length];
  const initials = getInitials(seed || "U");
  const fontSize = Math.round(size * 0.38);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorA}" />
        <stop offset="100%" stop-color="${colorB}" />
      </linearGradient>
    </defs>
    <rect width="${size}" height="${size}" fill="url(#g)" />
    <text x="50%" y="50%" dy="0.08em" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="600" fill="white" text-anchor="middle" dominant-baseline="middle">${initials}</text>
  </svg>`;

  return svgToDataUri(svg);
}

/**
 * Generates a thumbnail/cover placeholder: gradient background with a label
 * and a simple decorative pattern. Used for project thumbnails, certificate
 * images, etc. where no real uploaded image exists yet.
 */
export function generateThumbnailPlaceholder(
  seed: string,
  width = 600,
  height = 400,
  label?: string
): string {
  const [colorA, colorB] = PALETTE[hashString(seed) % PALETTE.length];
  const displayLabel = label ?? seed;
  const fontSize = Math.round(Math.min(width, height) * 0.07);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorA}" />
        <stop offset="100%" stop-color="${colorB}" />
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#g)" />
    <circle cx="${width * 0.85}" cy="${height * 0.15}" r="${Math.min(width, height) * 0.35}" fill="white" opacity="0.08" />
    <circle cx="${width * 0.1}" cy="${height * 0.9}" r="${Math.min(width, height) * 0.25}" fill="white" opacity="0.08" />
    <text x="50%" y="50%" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="600" fill="white" fill-opacity="0.9" text-anchor="middle" dominant-baseline="middle">${displayLabel}</text>
  </svg>`;

  return svgToDataUri(svg);
}
