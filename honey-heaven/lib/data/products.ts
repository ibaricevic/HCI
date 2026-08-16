import type { Product } from "@/lib/types";

/**
 * Mock product catalog. Images are picsum.photos placeholders keyed by a
 * stable seed so they stay consistent across builds — see README for the
 * list of real photos to shoot before launch.
 */
export const products: Product[] = [
  {
    id: "acacia-honey",
    slug: "acacia-honey",
    name: "Acacia Honey",
    category: "honey",
    price: 8.9,
    weight: "250g",
    shortDescription: "Light, delicate and slow to crystallize — our most popular everyday honey.",
    longDescription:
      "Our Acacia Honey is harvested in late spring when the acacia trees along the Sava river valley burst into bloom. It's one of the palest, most delicate honeys we produce — almost water-clear when fresh — with a mild, floral sweetness and none of the waxy aftertaste some honeys have. Because of its high fructose content it stays liquid far longer than other varieties, making it a favorite for tea, yoghurt, and anyone who says they \"don't usually like honey.\"",
    origin: "Harvested from acacia groves along the Sava river valley, Slavonia",
    nutrition: "One tablespoon (21g) ≈ 64 kcal. Raw, unpasteurized, unfiltered.",
    badges: ["Best Seller"],
    images: [
      "https://picsum.photos/seed/acacia-honey-1/900/900",
      "https://picsum.photos/seed/acacia-honey-2/900/900",
    ],
    inStock: true,
    collections: ["bestsellers"],
    quizTags: ["mild", "floral", "for-tea", "everyday"],
  },
  {
    id: "wildflower-honey",
    slug: "wildflower-honey",
    name: "Wildflower Honey",
    category: "honey",
    price: 7.9,
    weight: "250g",
    shortDescription: "Our house honey — a golden, well-rounded blend of whatever the bees found first.",
    longDescription:
      "No two jars of wildflower honey are quite the same, and that's the point. Our bees forage freely across the meadows surrounding the farm, gathering nectar from clover, dandelion, sage and dozens of other wildflowers as they bloom through the season. The result is a rounded, medium-amber honey with a balanced sweetness — the one we reach for most often at home, and the one we recommend to first-time customers.",
    origin: "Foraged from wildflower meadows surrounding the farm, Istria",
    nutrition: "One tablespoon (21g) ≈ 61 kcal. Raw, unpasteurized, unfiltered.",
    images: [
      "https://picsum.photos/seed/wildflower-honey-1/900/900",
      "https://picsum.photos/seed/wildflower-honey-2/900/900",
    ],
    inStock: true,
    collections: ["bestsellers"],
    quizTags: ["mild", "everyday", "for-tea"],
  },
  {
    id: "chestnut-honey",
    slug: "chestnut-honey",
    name: "Chestnut Honey",
    category: "honey",
    price: 9.5,
    weight: "250g",
    shortDescription: "Dark, robust and slightly bitter — a honey for people who take their coffee black.",
    longDescription:
      "Chestnut honey is not for the faint of heart. Harvested from the chestnut forests of Gorski Kotar, it's dark amber to almost brown, with a bold, slightly bitter, almost woody flavor that lingers. It's traditionally valued for its high mineral content and is a favorite drizzled over aged cheese or stirred into strong black coffee. If our Acacia Honey is a gentle introduction to honey, this is for people who already know what they like.",
    origin: "Harvested from chestnut forests in Gorski Kotar",
    nutrition: "One tablespoon (21g) ≈ 60 kcal. Naturally high in minerals and antioxidants.",
    badges: ["Limited Batch"],
    images: [
      "https://picsum.photos/seed/chestnut-honey-1/900/900",
      "https://picsum.photos/seed/chestnut-honey-2/900/900",
    ],
    inStock: true,
    collections: [],
    quizTags: ["strong", "dark", "wellness"],
  },
  {
    id: "lavender-honey",
    slug: "lavender-honey",
    name: "Lavender Honey",
    category: "honey",
    price: 10.9,
    weight: "250g",
    shortDescription: "A fragrant, floral honey from this year's first Dalmatian lavender bloom.",
    longDescription:
      "Every July, our hives travel to the lavender fields of Hvar for a few short weeks while the plant is in full bloom. The honey the bees bring back is unmistakably perfumed — light amber, silky in texture, with a floral aroma that carries through in every spoonful. It's a small-batch harvest limited by how long the lavender actually flowers, so quantities vary year to year.",
    origin: "Harvested in the hills of Dalmatia, from lavender fields on Hvar",
    nutrition: "One tablespoon (21g) ≈ 63 kcal. Raw, unpasteurized, unfiltered.",
    badges: ["New Harvest"],
    images: [
      "https://picsum.photos/seed/lavender-honey-1/900/900",
      "https://picsum.photos/seed/lavender-honey-2/900/900",
    ],
    inStock: true,
    collections: ["new-harvest"],
    quizTags: ["mild", "floral", "for-gifting"],
  },
  {
    id: "forest-honeydew-honey",
    slug: "forest-honeydew-honey",
    name: "Forest Honeydew Honey",
    category: "honey",
    price: 11.9,
    weight: "250g",
    shortDescription: "A rare, mineral-rich dark honey made from tree sap rather than flower nectar.",
    longDescription:
      "Honeydew honey isn't made from flower nectar at all — it comes from the sweet secretions certain insects leave on fir and spruce trees, which our bees collect in the forests above the farm. It's darker, less sweet and more mineral than blossom honeys, with a rich, almost malty depth. Production depends entirely on weather conditions each summer, which is why we only bottle it in good years.",
    origin: "Collected from fir and spruce forests near Gorski Kotar",
    nutrition: "One tablespoon (21g) ≈ 58 kcal. Naturally high in minerals; slow to crystallize.",
    badges: ["Limited Batch"],
    images: [
      "https://picsum.photos/seed/forest-honeydew-1/900/900",
      "https://picsum.photos/seed/forest-honeydew-2/900/900",
    ],
    inStock: true,
    collections: [],
    quizTags: ["strong", "dark", "wellness"],
  },
  {
    id: "raw-honeycomb",
    slug: "raw-honeycomb",
    name: "Raw Honeycomb",
    category: "honey",
    price: 14.9,
    weight: "300g",
    shortDescription: "Honey the way the bees made it — comb, wax and all, straight from the hive.",
    longDescription:
      "This is honey in its most unprocessed form: cut straight from the frame, with the wax cappings and comb structure fully intact. Chew it, spread it on warm bread, or let a piece dissolve slowly in tea — the honeycomb wax is completely edible and safe. Nothing is added, nothing is filtered, nothing is heated. It's the closest you can get to standing next to the hive yourself.",
    origin: "Cut fresh from hive frames at the home apiary, Istria",
    nutrition: "Contains raw honey, edible beeswax and trace pollen. Unfiltered, unheated.",
    badges: ["Organic Certified"],
    images: [
      "https://picsum.photos/seed/raw-honeycomb-1/900/900",
      "https://picsum.photos/seed/raw-honeycomb-2/900/900",
    ],
    inStock: true,
    collections: ["bestsellers"],
    quizTags: ["strong", "for-gifting"],
  },
  {
    id: "bee-pollen",
    slug: "bee-pollen",
    name: "Bee Pollen",
    category: "bee-products",
    price: 12.9,
    weight: "150g",
    shortDescription: "Granulated flower pollen, gathered by our bees and gently dried for a daily wellness boost.",
    longDescription:
      "Bee pollen is collected using a mesh trap at the hive entrance that gently brushes pollen pellets from the bees' legs as they return from foraging — it doesn't harm the colony. We dry it at low temperature to preserve its nutrients. Most customers add a spoonful to smoothies or yoghurt each morning. It has a distinctive earthy, slightly floral taste that takes some getting used to.",
    origin: "Collected from hive entrance traps at the home apiary, Istria",
    nutrition: "One tablespoon (10g) ≈ 30 kcal. Contains trace amino acids, vitamins and enzymes.",
    badges: ["Organic Certified"],
    images: [
      "https://picsum.photos/seed/bee-pollen-1/900/900",
      "https://picsum.photos/seed/bee-pollen-2/900/900",
    ],
    inStock: true,
    collections: [],
    quizTags: ["wellness", "strong"],
  },
  {
    id: "propolis-tincture",
    slug: "propolis-tincture",
    name: "Propolis Tincture",
    category: "bee-products",
    price: 9.9,
    weight: "30ml",
    shortDescription: "A concentrated alcohol extract of bee propolis — a staple of our family's medicine cabinet.",
    longDescription:
      "Bees make propolis by mixing resin from tree buds with wax and their own enzymes, using it to seal and disinfect the hive. We scrape it carefully from the hive frames and steep it slowly in alcohol to draw out its compounds. A few drops in water or tea is a tradition in our family every autumn. Comes in a dark glass dropper bottle to protect it from light.",
    origin: "Scraped from hive frames at the home apiary, Istria",
    nutrition: "30ml dropper bottle, 20% propolis extract. Take as drops, diluted in water or tea.",
    images: [
      "https://picsum.photos/seed/propolis-tincture-1/900/900",
      "https://picsum.photos/seed/propolis-tincture-2/900/900",
    ],
    inStock: true,
    collections: [],
    quizTags: ["wellness", "strong"],
  },
  {
    id: "royal-jelly",
    slug: "royal-jelly",
    name: "Royal Jelly",
    category: "bee-products",
    price: 19.9,
    weight: "10g",
    shortDescription: "The rare, nutrient-dense substance worker bees feed exclusively to their queen.",
    longDescription:
      "Royal jelly is produced by young worker bees and fed to every larva for the first few days of life — and exclusively to the larva destined to become queen, for her entire life. It's notoriously labor-intensive to harvest, which is why it's the most expensive item in our shop. We keep it refrigerated and bottle it in small batches to preserve freshness; a small dose (roughly a rice grain's worth) is the traditional daily serving.",
    origin: "Harvested by hand from queen cells at the home apiary, Istria",
    nutrition: "10g jar. Store refrigerated. Traditional serving: 200-300mg daily, taken under the tongue.",
    badges: ["Limited Batch"],
    images: [
      "https://picsum.photos/seed/royal-jelly-1/900/900",
      "https://picsum.photos/seed/royal-jelly-2/900/900",
    ],
    inStock: true,
    collections: [],
    quizTags: ["wellness"],
  },
  {
    id: "beeswax-candles",
    slug: "beeswax-candles",
    name: "Beeswax Candles (Set of 3)",
    category: "bee-products",
    price: 13.9,
    weight: "3 x 90g",
    shortDescription: "Hand-poured pillar candles from pure, filtered beeswax — clean-burning and honey-scented.",
    longDescription:
      "Every candle starts as leftover cappings wax from our honey harvest — melted, filtered and hand-poured into simple pillar molds by the family over winter. Unlike paraffin, beeswax burns cleanly with a naturally sweet, faint honey scent and no soot. Each set comes with three medium pillars, perfect on their own or as part of a gift box.",
    origin: "Hand-poured from filtered cappings wax at the home apiary, Istria",
    nutrition: "3 pillar candles, approx. 90g and 6-7 hours burn time each. 100% pure beeswax.",
    badges: ["Best Seller"],
    images: [
      "https://picsum.photos/seed/beeswax-candles-1/900/900",
      "https://picsum.photos/seed/beeswax-candles-2/900/900",
    ],
    inStock: true,
    collections: ["bestsellers", "gift-sets"],
    quizTags: ["for-gifting"],
  },
  {
    id: "honey-soap",
    slug: "honey-soap",
    name: "Honey Soap",
    category: "bee-products",
    price: 6.5,
    weight: "100g bar",
    shortDescription: "A gentle, cold-processed bar soap made with our own honey and beeswax.",
    longDescription:
      "We cold-process this soap in small batches using olive oil, our own beeswax and a spoonful of raw honey in every bar, which acts as a natural humectant and gives it a subtle golden color. It's fragrance-free aside from the faint natural scent of honey, and gentle enough for daily use. Cures for six weeks before it ever reaches a shelf.",
    origin: "Cold-processed by hand at the home apiary, Istria",
    nutrition: "100g bar. Ingredients: olive oil, beeswax, raw honey, lye, water. No added fragrance.",
    badges: ["New Harvest"],
    images: [
      "https://picsum.photos/seed/honey-soap-1/900/900",
      "https://picsum.photos/seed/honey-soap-2/900/900",
    ],
    inStock: true,
    collections: ["new-harvest"],
    quizTags: ["for-gifting", "everyday"],
  },
  {
    id: "taste-of-honey-heaven-gift-box",
    slug: "taste-of-honey-heaven-gift-box",
    name: "Taste of Honey Heaven Gift Box",
    category: "gift-sets",
    price: 24.9,
    weight: "Boxed set",
    shortDescription: "Our three bestselling honeys, a beeswax candle and a honey soap, gift-wrapped and ready to give.",
    longDescription:
      "The gift box we send when we want to introduce someone to everything we do: a jar each of Acacia, Wildflower and Chestnut honey, one beeswax candle and a bar of honey soap, packed in a kraft box lined with straw and tied with twine. It ships with a handwritten card slot so you can add your own note. Our most-gifted item, by far.",
    origin: "Packed and gift-wrapped by hand at the home apiary, Istria",
    nutrition: "Contains: Acacia Honey 250g, Wildflower Honey 250g, Chestnut Honey 250g, 1 beeswax candle, 1 honey soap bar.",
    badges: ["Best Seller"],
    images: [
      "https://picsum.photos/seed/gift-box-1/900/900",
      "https://picsum.photos/seed/gift-box-2/900/900",
    ],
    inStock: true,
    collections: ["bestsellers", "gift-sets"],
    quizTags: ["for-gifting"],
  },
  {
    id: "beekeepers-discovery-set",
    slug: "beekeepers-discovery-set",
    name: "Beekeeper's Discovery Set",
    category: "gift-sets",
    price: 22.9,
    weight: "Boxed set",
    shortDescription: "A curated sampler of our rarer harvests — lavender honey, bee pollen and propolis tincture.",
    longDescription:
      "For the person on your list who already has a favorite jar of honey at home and wants to try something new. This set pairs our small-batch Lavender Honey with a jar of Bee Pollen and a bottle of Propolis Tincture, so they can explore the full range of what the hive produces beyond honey itself. Comes in the same gift-wrapped kraft box as our other sets.",
    origin: "Packed and gift-wrapped by hand at the home apiary, Istria",
    nutrition: "Contains: Lavender Honey 250g, Bee Pollen 150g, Propolis Tincture 30ml.",
    badges: ["New Harvest"],
    images: [
      "https://picsum.photos/seed/discovery-set-1/900/900",
      "https://picsum.photos/seed/discovery-set-2/900/900",
    ],
    inStock: true,
    collections: ["gift-sets", "new-harvest"],
    quizTags: ["for-gifting", "wellness"],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (candidate) =>
        candidate.id !== product.id && candidate.category === product.category
    )
    .slice(0, limit);
}

export function getProductsByCollection(collection: Product["collections"][number]) {
  return products.filter((product) => product.collections.includes(collection));
}
