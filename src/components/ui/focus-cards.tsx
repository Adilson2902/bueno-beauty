"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: FocusCardItem;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out",
        hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
      )}
    >
      <img
        src={card.src}
        alt={card.title}
        className="object-cover absolute inset-0 h-full w-full"
      />
      <div
        className={cn(
          "absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/10 to-transparent px-4 py-5 transition-opacity duration-300",
          hovered !== null && hovered !== index ? "opacity-40" : "opacity-100"
        )}
      >
        <div>
          <div className="font-display text-base font-bold text-white md:text-xl">
            {card.title}
          </div>
          {card.subtitle ? (
            <p className="mt-1 text-sm text-white/80">{card.subtitle}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
);

Card.displayName = "Card";

export type FocusCardItem = {
  title: string;
  src: string;
  subtitle?: string;
};

export function FocusCards({
  cards,
  className,
}: {
  cards: FocusCardItem[];
  className?: string;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className={cn("grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5", className)}>
      {cards.map((card, index) => (
        <Card
          key={`${card.title}-${index}`}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
