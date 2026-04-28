export interface Review {
  id: string;
  fragment: string; // poetic short — for scattered display
  full: string;
  author: string;
  source: string;
  rating: number;
}

export const REVIEWS: Review[] = [
  {
    id: "r1",
    fragment: "It does not announce itself — it remembers you.",
    full:
      "It does not announce itself — it remembers you. Hours later, friends turn around in a room and ask what is in the air. Soieblanche has become my second skin; I will not return to anything brighter.",
    author: "Hana M.",
    source: "Verified Buyer",
    rating: 5,
  },
  {
    id: "r2",
    fragment: "Wet stone. Lamplight. A door closing somewhere else.",
    full:
      "Noctambule is a film I keep rewatching. The opening is metallic and cold; the dry-down is warm leather and a hand on the small of the back. Worth every cent.",
    author: "Daniyar S.",
    source: "Verified Buyer",
    rating: 5,
  },
  {
    id: "r3",
    fragment: "The first perfume that made me think about silence.",
    full:
      "Obsidienne does not perform. It listens. The smoked leather is masterful and the longevity is unreal — twelve hours and still humming on a wool collar.",
    author: "Mira P.",
    source: "Verified Buyer",
    rating: 5,
  },
  {
    id: "r4",
    fragment: "Like sunlight you can wear.",
    full:
      "Lume à Vive is everything I want from a daytime fragrance: bright without sweetness, modern without irony. The neroli and grapefruit are fizz; the dry-down is bare skin in a clean shirt.",
    author: "Élodie F.",
    source: "Press",
    rating: 4.5,
  },
  {
    id: "r5",
    fragment: "Frankincense at the threshold of sleep.",
    full:
      "Veille Noire is meditative perfumery. It is not a crowd-pleaser. It is a long, patient evening with someone who knows you well.",
    author: "Tomás R.",
    source: "Verified Buyer",
    rating: 5,
  },
  {
    id: "r6",
    fragment: "Pale, wide, kind. A field at five in the afternoon.",
    full:
      "Champs d'Ivoire is the rare perfume that makes you feel forgiven. Wear it on a long flight; arrive a different version of yourself.",
    author: "Naila K.",
    source: "Verified Buyer",
    rating: 5,
  },
  {
    id: "r7",
    fragment: "I bought a second bottle the next morning.",
    full:
      "I rarely review — but Soieblanche made me. The opening is iris and pear and the dry-down is a memory of someone I almost forgot. Bought a second bottle to keep at the office.",
    author: "Adèle V.",
    source: "Verified Buyer",
    rating: 5,
  },
  {
    id: "r8",
    fragment: "It feels older than it is. In the best possible way.",
    full:
      "Velour smells like a house that has stood for a hundred years. Beautifully made, beautifully restrained.",
    author: "Hugo D.",
    source: "Press",
    rating: 5,
  },
];
