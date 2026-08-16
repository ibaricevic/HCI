export interface Workshop {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  schedule: string;
}

export const workshops: Workshop[] = [
  {
    id: "farm-apiary-tour",
    title: "Farm & Apiary Tour",
    description:
      "A guided walk through the hives with full protective gear, followed by a tasting of three honey varieties straight from the jar.",
    duration: "1.5 hours",
    price: "€12 per person",
    schedule: "Weekends, April – October",
  },
  {
    id: "beekeeping-for-beginners",
    title: "Beekeeping for Beginners",
    description:
      "Suit up and open a working hive with us. Learn the basics of hive inspection, equipment and the beekeeper's yearly calendar.",
    duration: "3 hours",
    price: "€45 per person",
    schedule: "Monthly, May – September",
  },
  {
    id: "honey-tasting-experience",
    title: "Honey Tasting & Pairing Experience",
    description:
      "A guided tasting of five honey varieties, paired with local cheese and fresh bread, hosted in our garden.",
    duration: "1 hour",
    price: "€18 per person",
    schedule: "By appointment",
  },
  {
    id: "kids-bee-discovery-day",
    title: "Kids' Bee Discovery Day",
    description:
      "A family-friendly morning of safe, hands-on activities — candle rolling, honey tasting, and a peek at an observation hive.",
    duration: "2 hours",
    price: "€15 per child, adults free",
    schedule: "School holidays",
  },
];

export function getWorkshopById(id: string) {
  return workshops.find((workshop) => workshop.id === id);
}
