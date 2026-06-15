export interface Plan {
  label: string;
  price: number;
  note?: string;
}

export interface Product {
  slug: string;
  name: string;
  emoji: string;
  badge?: string;
  plans: Plan[];
}

export const products: Product[] = [
  {
    slug: "canva",
    name: "Canva",
    emoji: "🎨",
    badge: "BEST SELLER",
    plans: [
      { label: "Pro/Edu 1 Bulan", price: 5000, note: "sharing" },
      { label: "Pro/Edu 12 Bulan", price: 20000, note: "sharing" },
      { label: "Lifetime", price: 25000, note: "sharing" },
    ],
  },
  {
    slug: "youtube",
    name: "YouTube Premium",
    emoji: "▶️",
    plans: [
      { label: "Family Plan 1 Bulan", price: 5000, note: "famplan" },
      { label: "Individual 1 Bulan", price: 10000, note: "indplan sharing" },
      { label: "Individual 3 Bulan", price: 25000, note: "indplan sharing" },
      { label: "Individual Private 1 Bulan", price: 20000, note: "indplan private" },
      { label: "Individual Private 3 Bulan", price: 40000, note: "indplan private" },
    ],
  },
  {
    slug: "spotify",
    name: "Spotify",
    emoji: "🎵",
    plans: [
      { label: "1 Profil 1 Bulan", price: 35000, note: "1 user all device UHD" },
      { label: "1 Profil 2 Bulan", price: 65000, note: "1 user all device UHD" },
      { label: "1 Profil 3 Bulan", price: 85000, note: "1 user all device UHD" },
    ],
  },
  {
    slug: "netflix",
    name: "Netflix",
    emoji: "🎬",
    plans: [
      { label: "Sharing 1 Bulan", price: 10000, note: "all device" },
      { label: "Sharing 2 Bulan", price: 15000, note: "all device" },
      { label: "Sharing 3 Bulan", price: 20000, note: "all device" },
      { label: "Private Mobile 1 Bulan", price: 15000, note: "premier platinum mobile" },
      { label: "Private Premier 1 Bulan", price: 30000, note: "premier platinum" },
    ],
  },
  {
    slug: "vidio",
    name: "Vidio Premier",
    emoji: "📺",
    plans: [
      { label: "Sharing Basic 1 Bulan", price: 35000, note: "all device" },
      { label: "Private Basic 1 Bulan", price: 65000, note: "all device" },
    ],
  },
  {
    slug: "wetv",
    name: "WeTV",
    emoji: "🎭",
    plans: [
      { label: "Sharing 1 Bulan", price: 10000, note: "all device" },
      { label: "Sharing 2 Bulan", price: 15000, note: "all device" },
    ],
  },
  {
    slug: "zoom",
    name: "Zoom",
    emoji: "💻",
    plans: [
      { label: "100 Peserta 1 Hari", price: 20000 },
      { label: "100 Peserta 7 Hari", price: 50000 },
      { label: "100 Peserta 30 Hari", price: 150000 },
      { label: "300 Peserta 1 Hari", price: 35000 },
      { label: "300 Peserta 3 Hari", price: 65000 },
      { label: "300 Peserta 7 Hari", price: 100000 },
    ],
  },
  {
    slug: "scribd",
    name: "Scribd",
    emoji: "📚",
    plans: [
      { label: "Private 1 Bulan", price: 10000, note: "all device" },
    ],
  },
  {
    slug: "picsart",
    name: "Picsart",
    emoji: "🖼️",
    plans: [
      { label: "1 Akun 1 Bulan", price: 10000, note: "anti screen limit" },
      { label: "1 Akun 2 Bulan", price: 20000, note: "anti screen limit" },
      { label: "1 Akun 3 Bulan", price: 25000, note: "anti screen limit" },
    ],
  },
  {
    slug: "bstation",
    name: "BStation",
    emoji: "📡",
    plans: [
      { label: "Sharing 1 Bulan", price: 5000, note: "all device" },
      { label: "Sharing 3 Bulan", price: 15000, note: "all device" },
    ],
  },
  {
    slug: "genflix",
    name: "Genflix",
    emoji: "🎞️",
    plans: [
      { label: "Sharing 1 Bulan", price: 40000, note: "all device, full guarantee" },
    ],
  },
  {
    slug: "capcut",
    name: "CapCut",
    emoji: "✂️",
    plans: [
      { label: "Private 3 Bulan", price: 25000, note: "license account" },
    ],
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    emoji: "💼",
    plans: [
      { label: "Sharing 1 Bulan", price: 15000, note: "all app" },
      { label: "Private 1 Bulan", price: 25000, note: "all app" },
    ],
  },
  {
    slug: "amazon",
    name: "Amazon Prime",
    emoji: "📦",
    plans: [
      { label: "1 Akun 1 Bulan", price: 10000, note: "anti screen limit" },
      { label: "1 Akun 2 Bulan", price: 20000, note: "anti screen limit" },
      { label: "1 Akun 3 Bulan", price: 25000, note: "anti screen limit" },
    ],
  },
  {
    slug: "lightroom",
    name: "Lightroom",
    emoji: "📷",
    plans: [
      { label: "Sharing 12 Bulan", price: 25000, note: "all device, no guarantee" },
    ],
  },
  {
    slug: "perplexity",
    name: "Perplexity AI",
    emoji: "🔍",
    plans: [
      { label: "Family Plan 1 Bulan", price: 30000, note: "all device, full guarantee" },
    ],
  },
  {
    slug: "turnitin",
    name: "Turnitin",
    emoji: "📝",
    plans: [
      { label: "Cek 1 File", price: 2000, note: "no repo, fast check" },
      { label: "Cek 10 File", price: 15000, note: "no repo, fast check" },
    ],
  },
  {
    slug: "chatgpt",
    name: "ChatGPT Plus",
    emoji: "🤖",
    plans: [
      { label: "Sharing 1 Bulan", price: 35000, note: "all device, full guarantee" },
      { label: "Private 1 Bulan", price: 50000, note: "all device, full guarantee" },
    ],
  },
  {
    slug: "grammarly",
    name: "Grammarly",
    emoji: "✍️",
    plans: [
      { label: "Sharing 1 Bulan", price: 20000, note: "all device, full guarantee" },
    ],
  },
  {
    slug: "duolingo",
    name: "Duolingo Plus",
    emoji: "🦉",
    plans: [
      { label: "Sharing 1 Tahun", price: 25000, note: "6 month warranty" },
    ],
  },
  {
    slug: "getcontact",
    name: "GetContact",
    emoji: "📞",
    plans: [
      { label: "Sharing 1 Tahun", price: 25000, note: "6 month warranty" },
    ],
  },
  {
    slug: "gemini",
    name: "Gemini Advanced",
    emoji: "💎",
    plans: [
      { label: "Private 1 Bulan", price: 35000, note: "get account" },
    ],
  },
  {
    slug: "camscanner",
    name: "CamScanner",
    emoji: "📄",
    plans: [
      { label: "Private 1 Bulan", price: 35000, note: "get account" },
    ],
  },
  {
    slug: "deepl",
    name: "DeepL Pro",
    emoji: "🌐",
    plans: [
      { label: "Private 1 Bulan", price: 15000, note: "get account" },
    ],
  },
  {
    slug: "alight-motion",
    name: "Alight Motion",
    emoji: "🎬",
    plans: [
      { label: "Private 4 Bulan", price: 50000, note: "get account, free drive 2TB" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}
