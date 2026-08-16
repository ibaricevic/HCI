import type { Product, QuizQuestion, QuizTag } from "@/lib/types";
import { products } from "@/lib/data/products";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "flavor",
    question: "How do you like your honey to taste?",
    options: [
      { label: "Light, floral and delicate", tags: ["mild", "floral"] },
      { label: "Bold, dark and intense", tags: ["strong", "dark"] },
    ],
  },
  {
    id: "use",
    question: "What will you mostly use it for?",
    options: [
      { label: "Sweetening my tea or coffee", tags: ["for-tea"] },
      { label: "Everyday cooking and spreading", tags: ["everyday"] },
      { label: "A daily wellness routine", tags: ["wellness"] },
    ],
  },
  {
    id: "recipient",
    question: "Is this honey for you, or a gift?",
    options: [
      { label: "Just for me", tags: ["everyday"] },
      { label: "It's a gift for someone", tags: ["for-gifting"] },
    ],
  },
];

/** Scores every product against the tags collected during the quiz and
 * returns the best match, falling back to a bestseller if nothing scores. */
export function getQuizRecommendation(collectedTags: QuizTag[]): Product {
  let best: Product | undefined;
  let bestScore = -1;

  for (const product of products) {
    const tags = product.quizTags ?? [];
    const score = tags.filter((tag) => collectedTags.includes(tag)).length;
    if (score > bestScore) {
      bestScore = score;
      best = product;
    }
  }

  return (
    best ??
    products.find((p) => p.badges?.includes("Best Seller")) ??
    products[0]
  );
}
