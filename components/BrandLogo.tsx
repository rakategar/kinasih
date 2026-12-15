import type { Product } from "@/lib/products";
import { brandIcons } from "@/lib/brand-icons";

// Layanan tanpa ikon di simple-icons: pakai tile huruf berwarna brand.
// Untuk logo resmi, taruh file di public/logos/ lalu tambahkan di sini.
const brandMarks: Record<string, { text: string; color: string }> = {
  disney: { text: "D+", color: "#113CCF" },
  meitu: { text: "M", color: "#FF2E7E" },
};

const sizes = {
  sm: { box: "w-12 h-12 rounded-xl", icon: "w-6 h-6", text: "text-lg", emoji: "text-3xl" },
  lg: { box: "w-20 h-20 rounded-2xl", icon: "w-10 h-10", text: "text-3xl", emoji: "text-5xl" },
};

export default function BrandLogo({
  product,
  size = "sm",
}: {
  product: Pick<Product, "slug" | "name" | "emoji">;
  size?: keyof typeof sizes;
}) {
  const s = sizes[size];
  const icon = brandIcons[product.slug];
  const mark = brandMarks[product.slug];

  if (icon) {
    return (
      <span
        className={`${s.box} inline-flex items-center justify-center shadow-lg`}
        style={{ backgroundColor: icon.color }}
        role="img"
        aria-label={`Logo ${product.name}`}
      >
        <svg className={`${s.icon} text-white`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={icon.path} />
        </svg>
      </span>
    );
  }

  if (mark) {
    return (
      <span
        className={`${s.box} ${s.text} inline-flex items-center justify-center font-extrabold text-white shadow-lg`}
        style={{ backgroundColor: mark.color }}
        role="img"
        aria-label={`Logo ${product.name}`}
      >
        {mark.text}
      </span>
    );
  }

  return (
    <span className={`${s.box} ${s.emoji} inline-flex items-center justify-center bg-white/5`} aria-hidden="true">
      {product.emoji}
    </span>
  );
}
