export type Family = "him" | "her" | "unisex";

export interface Fragrance {
  slug: string;
  name: string;
  tagline: string;
  story: string;
  family: Family;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  price: number;
  image: string;
  hex: string; // ambient tint for the panel
}

export const FRAGRANCES: Fragrance[] = [
  {
    slug: "noctambule",
    name: "Noctambule",
    tagline: "A nocturnal walk through wet stone and bergamot.",
    story:
      "It begins after midnight on a slick boulevard. Cold lamplight falls across damp paving — the air tightens, then opens.",
    family: "him",
    topNotes: ["Bergamot", "Black Pepper", "Petrichor"],
    heartNotes: ["Iris", "Vetiver", "Cardamom"],
    baseNotes: ["Oud", "Amber", "Wet Stone"],
    price: 220,
    image: "/images/bottles/noctambule.jpg",
    hex: "#0A1128",
  },
  {
    slug: "soieblanche",
    name: "Soie Blanche",
    tagline: "White silk drawn over warm skin at dusk.",
    story:
      "A breath of ambrette and iris, cooled by a long pull of magnolia. The fragrance lingers like a hand left on a banister.",
    family: "her",
    topNotes: ["White Magnolia", "Pear Skin", "Aldehydes"],
    heartNotes: ["Ambrette", "Iris", "Jasmine Sambac"],
    baseNotes: ["Sandalwood", "White Musk", "Suede"],
    price: 240,
    image: "/images/bottles/soieblanche.jpg",
    hex: "#0D1530",
  },
  {
    slug: "obsidienne",
    name: "Obsidienne",
    tagline: "Smoked glass, leather, the silence of held breath.",
    story:
      "Volcanic and quiet. A leather lining warmed in the dark; resin smouldering at the edge of a room.",
    family: "unisex",
    topNotes: ["Pink Pepper", "Cypress", "Cade"],
    heartNotes: ["Black Tea", "Smoked Leather", "Labdanum"],
    baseNotes: ["Birch Tar", "Vetiver", "Black Amber"],
    price: 260,
    image: "/images/bottles/obsidienne.jpg",
    hex: "#050A1A",
  },
  {
    slug: "lumeavive",
    name: "Lume à Vive",
    tagline: "Sunlight on a marble bath, citrus rind in the steam.",
    story:
      "A bright edge — neroli, pink grapefruit, the salt of sun-warmed skin. Vivid, not loud.",
    family: "her",
    topNotes: ["Neroli", "Pink Grapefruit", "Lemon Leaf"],
    heartNotes: ["Orange Blossom", "Honeysuckle", "Tea Rose"],
    baseNotes: ["White Amber", "Cedar", "Salt Skin"],
    price: 210,
    image: "/images/bottles/lumeavive.jpg",
    hex: "#0E1A38",
  },
  {
    slug: "veillenoire",
    name: "Veille Noire",
    tagline: "A vigil at the threshold of sleep.",
    story:
      "Dark and contemplative. Frankincense smoulders in a brass dish; wool blankets carry the cold of the hallway.",
    family: "him",
    topNotes: ["Saffron", "Cardamom", "Pink Berry"],
    heartNotes: ["Frankincense", "Tobacco Flower", "Rose Centifolia"],
    baseNotes: ["Vanilla Husk", "Cashmere Wood", "Olibanum"],
    price: 250,
    image: "/images/bottles/veillenoire.jpg",
    hex: "#0A1024",
  },
  {
    slug: "champsdivoire",
    name: "Champs d'Ivoire",
    tagline: "A field of cream wheat after a long, low rain.",
    story:
      "Wide and pale: heliotrope, fig leaf, soft skin musk. A meditation on quiet and the colour of paper.",
    family: "unisex",
    topNotes: ["Fig Leaf", "Bitter Almond", "Green Mandarin"],
    heartNotes: ["Heliotrope", "Tonka Bloom", "Rice Steam"],
    baseNotes: ["Soft Musk", "Blonde Woods", "Vanilla Bean"],
    price: 230,
    image: "/images/bottles/champsdivoire.jpg",
    hex: "#0D1832",
  },
];

export function getFragrance(slug: string) {
  return FRAGRANCES.find((f) => f.slug === slug) ?? null;
}
