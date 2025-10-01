export type Gown = {
  id: string;
  name: string;
  collection: string;
  palette: string;
  silhouette: string;
  length: "Mini" | "Tea" | "Column" | "Ball" | "A-Line" | "Mermaid" | "Sheath";
  priceDetails: {
    rental?: string;
    bespoke?: string;
  };
  features: string[];
  imageUrl: string;
  isNew?: boolean;
};

export const gowns: Gown[] = [
  {
    id: "aurora-cascade",
    name: "Aurora Cascade Gown",
    collection: "Celestial Reverie",
    palette: "Iridescent champagne with crystal shimmer",
    silhouette: "Ball Gown",
    length: "Ball",
    priceDetails: {
      rental: "PHP 15,800",
      bespoke: "Starts at PHP 62,000",
    },
    features: [
      "Hand-applied aurora borealis beadwork",
      "Corseted bodice with internal boning",
      "Detachable cathedral overskirt",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    isNew: true,
  },
  {
    id: "halo-bloom",
    name: "Halo Bloom Ensemble",
    collection: "Celestial Reverie",
    palette: "Soft alabaster with blush undertones",
    silhouette: "A-Line",
    length: "A-Line",
    priceDetails: {
      rental: "PHP 12,900",
      bespoke: "Starts at PHP 54,000",
    },
    features: [
      "Illusion neckline with pearl clusters",
      "Featherlight organza petals",
      "Sweep train ideal for outdoor ceremonies",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "opaline-dusk",
    name: "Opaline Dusk Column",
    collection: "Celestial Reverie",
    palette: "Moonlit silver with soft obsidian embroidery",
    silhouette: "Column",
    length: "Column",
    priceDetails: {
      rental: "PHP 11,500",
      bespoke: "Starts at PHP 48,000",
    },
    features: [
      "Stretch crepe base for fluid movement",
      "Back godet with constellation beadwork",
      "Convertible off-shoulder sleeves",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "rosewater-sonata",
    name: "Rosewater Sonata",
    collection: "Botanical Dreams",
    palette: "Tea rose layered over porcelain base",
    silhouette: "Mermaid",
    length: "Mermaid",
    priceDetails: {
      rental: "PHP 13,200",
      bespoke: "Starts at PHP 57,000",
    },
    features: [
      "3D rosette appliqués cascading to hem",
      "Illusion back with lattice beadwork",
      "Built-in bustle for reception comfort",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    isNew: true,
  },
  {
    id: "eclat-meridian",
    name: "Éclat Meridian",
    collection: "Botanical Dreams",
    palette: "Sunlit vanilla with goldleaf accents",
    silhouette: "A-Line",
    length: "A-Line",
    priceDetails: {
      rental: "PHP 14,400",
      bespoke: "Starts at PHP 59,500",
    },
    features: [
      "Metallic floral embroidery with micro-sequins",
      "Square neckline with sculpted straps",
      "Hidden pockets for bridal essentials",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1520962919850-5858035b1939?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "luminous-vale",
    name: "Luminous Vale Cape",
    collection: "Botanical Dreams",
    palette: "Mist ivory layered with botanical lace",
    silhouette: "Sheath",
    length: "Sheath",
    priceDetails: {
      rental: "PHP 10,800",
      bespoke: "Starts at PHP 45,000",
    },
    features: [
      "Sheer detachable cape with leaf beadwork",
      "Longline satin underdress",
      "Pearl button trail along back seam",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1524250331019-1fdf98d4838e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "midnight-mirage",
    name: "Midnight Mirage",
    collection: "Regal Noir",
    palette: "Deep ink velvet with onyx shimmer",
    silhouette: "Ball Gown",
    length: "Ball",
    priceDetails: {
      rental: "PHP 16,500",
      bespoke: "Starts at PHP 66,000",
    },
    features: [
      "Structured sweetheart bodice",
      "Layered horsehair hem for volume",
      "Swarovski scatter detailing",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "monarch-illume",
    name: "Monarch Illume",
    collection: "Regal Noir",
    palette: "Warm gold lined with noir tulle",
    silhouette: "A-Line",
    length: "A-Line",
    priceDetails: {
      rental: "PHP 14,900",
      bespoke: "Starts at PHP 60,000",
    },
    features: [
      "Hand-cut metallic lace motifs",
      "Illusion long sleeves with cuff pearls",
      "Semi-cathedral train with bespoke bustle",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "velvet-solstice",
    name: "Velvet Solstice",
    collection: "Regal Noir",
    palette: "Obsidian velvet with silver foiled veins",
    silhouette: "Sheath",
    length: "Sheath",
    priceDetails: {
      rental: "PHP 12,400",
      bespoke: "Starts at PHP 52,000",
    },
    features: [
      "High collar with statement shoulder drape",
      "Sculpted waist paneling",
      "Beaded fringe along chapel train",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
  },
];
