"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import Reveal from "@/components/common/Reveal";
import { useCart } from "@/lib/context/CartContext";
import { quizQuestions, getQuizRecommendation } from "@/lib/data/quiz";
import type { QuizTag } from "@/lib/types";

export default function HoneyFinderQuiz() {
  const [step, setStep] = useState(0);
  const [tags, setTags] = useState<QuizTag[]>([]);
  const { addItem } = useCart();

  const isDone = step >= quizQuestions.length;
  const progress = Math.round(
    (Math.min(step, quizQuestions.length) / quizQuestions.length) * 100
  );

  function selectOption(optionTags: QuizTag[]) {
    setTags((prev) => [...prev, ...optionTags]);
    setStep((prev) => prev + 1);
  }

  function retake() {
    setStep(0);
    setTags([]);
  }

  const result = isDone ? getQuizRecommendation(tags) : null;

  function handleAddResultToCart() {
    if (!result) return;
    addItem(result, 1);
    toast.success(`${result.name} added to cart`);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal variant="scale">
        <div className="overflow-hidden rounded-3xl border border-honey-brown/10 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: framing copy */}
            <div className="honeycomb-bg-light relative flex flex-col justify-center gap-4 overflow-hidden bg-honey-navy p-8 sm:p-12">
              <div className="clip-hex flex h-12 w-12 items-center justify-center bg-honey-amber/20">
                <Sparkles className="h-6 w-6 text-honey-amber" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Not sure which honey is for you?
              </h2>
              <p className="text-base text-white/70 sm:text-lg">
                Answer three quick questions and we&apos;ll match you with the
                jar to start with. Takes about 30 seconds.
              </p>
            </div>

            {/* Right: interactive quiz */}
            <div className="flex flex-col justify-center p-8 sm:p-12">
              {!isDone ? (
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <Progress
                      value={progress}
                      className="h-1.5"
                      aria-label={`Quiz progress: question ${Math.min(step + 1, quizQuestions.length)} of ${quizQuestions.length}`}
                    />
                    <span className="batch-stamp shrink-0 text-xs font-medium text-honey-brown-light/85">
                      {Math.min(step + 1, quizQuestions.length)} / {quizQuestions.length}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-honey-brown">
                    {quizQuestions[step].question}
                  </h3>
                  <div className="mt-6 flex flex-col gap-3">
                    {quizQuestions[step].options.map((option) => (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => selectOption(option.tags)}
                        className="rounded-xl border border-honey-brown/10 bg-honey-cream px-5 py-3.5 text-left text-sm font-medium text-honey-brown transition-all hover:border-honey-indigo hover:bg-honey-indigo/5 hover:pl-6"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : result ? (
                <div className="flex flex-col gap-4" style={{ animation: "hex-in 0.5s cubic-bezier(0.16,1,0.3,1) both" }}>
                  <p className="text-sm font-medium text-honey-brown-light/80">
                    Based on your answers, we&apos;d start you with this one:
                  </p>
                  <div className="flex gap-4">
                    <div className="clip-hex relative h-24 w-24 shrink-0 overflow-hidden bg-honey-cream-dark">
                      <Image
                        src={result.images[0]}
                        alt={result.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-honey-brown">
                        {result.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-honey-brown-light/90">
                        {result.shortDescription}
                      </p>
                      <p className="tabular-nums mt-1 font-display text-lg font-semibold text-honey-brown">
                        €{result.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleAddResultToCart}
                      className="rounded-full bg-honey-indigo px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-honey-indigo/90"
                    >
                      Add to Cart
                    </button>
                    <Link
                      href={`/shop/${result.slug}`}
                      className="rounded-full border-2 border-honey-brown/15 px-5 py-2.5 text-sm font-semibold text-honey-brown transition-colors hover:bg-honey-cream"
                    >
                      View Product
                    </Link>
                    <button
                      type="button"
                      onClick={retake}
                      className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-honey-brown-light/85 hover:text-honey-brown"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Retake quiz
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
