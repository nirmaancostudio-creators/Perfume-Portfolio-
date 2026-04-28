export interface Chapter {
  number: string;
  title: string;
  background: string; // /images/editorial/...
  paragraphs: string[];
}

export const CHAPTERS: Chapter[] = [
  {
    number: "01",
    title: "On the Invisible",
    background: "/images/editorial/ch1.jpg",
    paragraphs: [
      "Perfume is the only art form that walks into a room before you do. It is also the only one that leaves before you notice.",
      "We do not write fragrances to be admired. We write them to be remembered — once, by one person, on a stairwell, three hours later.",
      "What you wear is invisible. What it does is not.",
    ],
  },
  {
    number: "02",
    title: "On Slowness",
    background: "/images/editorial/ch2.jpg",
    paragraphs: [
      "Each Velour formula is rested for ninety days before bottling. The molecules learn each other; the rough edges round.",
      "We refuse the calendar of seasonal launches. A fragrance that lasts a season is a fragrance that should have been a candle.",
      "Slowness is not a marketing position. It is the only honest way to make a thing that lives on skin.",
    ],
  },
  {
    number: "03",
    title: "On Material",
    background: "/images/editorial/ch3.jpg",
    paragraphs: [
      "Iris from Florence. Cardamom from Guatemala. Frankincense from the Dhofar valley. Vetiver from a single field in Haiti.",
      "We name our suppliers because we owe them that. There are no proprietary blends. There are growers, distillers, and the long quiet work of the harvest.",
      "If a material cannot be sourced honestly, it is not in the bottle.",
    ],
  },
  {
    number: "04",
    title: "On the Bottle",
    background: "/images/editorial/ch4.jpg",
    paragraphs: [
      "The Velour bottle is hand-poured glass with a brushed steel collar and a refillable core.",
      "It is not designed to be photogenic. It is designed to be returned to — across years, across rooms, across the small rituals that hold a life together.",
      "When the core empties, you bring it back. We refill it. The bottle remains.",
    ],
  },
];
