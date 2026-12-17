/**
 * Resolves a path inside the public/ directory using Vite's configured BASE_URL
 * so assets work identically in dev, preview, and GitHub Pages subpath hosting.
 */
export function resolvePublicAsset(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${normalizedBase}${normalizedPath}`;
}
