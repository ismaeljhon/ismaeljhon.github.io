import { Blocks } from "lucide-react";
import {
  siBigcommerce,
  siElectron,
  siElementor,
  siGutenberg,
  siNestjs,
  siNextdotjs,
  siPostgresql,
  siShopify,
  siVuedotjs,
  siVuetify,
  siWoocommerce,
  siWordpress,
  siZoho,
  type SimpleIcon,
} from "simple-icons";

const icons: Record<string, SimpleIcon> = {
  WordPress: siWordpress,
  WooCommerce: siWoocommerce,
  Shopify: siShopify,
  BigCommerce: siBigcommerce,
  Elementor: siElementor,
  Gutenberg: siGutenberg,
  "Next.js": siNextdotjs,
  NestJS: siNestjs,
  PostgreSQL: siPostgresql,
  "Vue.js": siVuedotjs,
  "Vue 3": siVuedotjs,
  Vuetify: siVuetify,
  Electron: siElectron,
  Zoho: siZoho,
  "Zoho Catalyst": siZoho,
};

/**
 * Monochrome brand logo (inherits the text color). Unknown names render nothing,
 * or a generic block icon when `fallback` is set, so every item in a stack list has an icon.
 */
export function TechIcon({ name, size = 14, fallback = false }: { name: string; size?: number; fallback?: boolean }) {
  const icon = icons[name];
  if (!icon) return fallback ? <Blocks size={size} aria-hidden className="shrink-0" /> : null;
  return (
    <svg role="img" aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path d={icon.path} />
    </svg>
  );
}
