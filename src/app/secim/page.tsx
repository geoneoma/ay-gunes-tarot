"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
import { getPositionLabel, getSpreadById } from "@/data/spreads";
import { DeckType, getDeckCards } from "@/data/decks";
import { TarotCard } from "@/data/tarot-deck";
import { DrawnCardItem, useReading } from "@/context/ReadingContext";
import { useSettings } from "@/context/SettingsContext";
import {
  triggerCardSelectFeedback,
  triggerRevealChime,
  triggerTapFeedback,
} from "@/lib/feedback";
import { TarotCardBack } from "@/components/CelestialArtwork";
import { TarotCardImage } from "@/components/TarotCardImage";

interface DeckCandidate {
  card: TarotCard;
  isReversed: boolean;
}

function shuffleDeck(deckType: DeckType, allowReversed: boolean): DeckCandidate[] {
  const arr = [...getDeckCards(deckType)];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.map((card) => ({
    card,
    isReversed: allowReversed ? Math.random() < 0.28 : false,
  }));
}

function CardSelectionInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const spreadId = searchParams.get("spread") || "uc-kart";
  const spread = useMemo(() => getSpreadById(spreadId), [spreadId]);
  const deckParam = searchParams.get("deck");
  const deckType: DeckType =
    deckParam === "katina" || deckParam === "tarot" ? deckParam : spread.deck;

  const { question, startNewReading } = useReading();
  const { soundAndHaptics, allowReversed } = useSettings();

  const [deck, setDeck] = useState<DeckCandidate[]>([]);
  const [centerIndex, setCenterIndex] = useState(12);
  const [selected, setSelected] = useState<DrawnCardItem[]>([]);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    setDeck(shuffleDeck(deckType, allowReversed));
    setSelected([]);
    setCenterIndex(12);
  }, [spreadId, deckType, allowReversed]);

  const targetCount = spread.cardCount || 3;
  const isComplete = selected.length >= targetCount;

  const shiftDeck = (delta: number) => {
    if (!deck.length) return;
    triggerTapFeedback(soundAndHaptics);
    setCenterIndex((prev) => {
      const next = prev + delta;
      if (next < 0) return deck.length - 1;
      if (next >= deck.length) return 0;
      return next;
    });
  };

  const handlePickCard = (candidate: DeckCandidate) => {
    if (isComplete) return;

    triggerCardSelectFeedback(soundAndHaptics);
    const pos = getPositionLabel(spread, selected.length);
    const nextItem: DrawnCardItem = {
      card: candidate.card,
      isReversed: candidate.isReversed,
      positionName: pos.name,
      positionDescription: pos.description,
    };

    const nextSelected = [...selected, nextItem];
    setSelected(nextSelected);
    setDeck((prev) => prev.filter((item) => item.card.id !== candidate.card.id));

    if (nextSelected.length >= targetCount) {
      triggerRevealChime(soundAndHaptics);
    }
  };

  const handleAutoComplete = () => {
    const remaining = targetCount - selected.length;
    if (remaining <= 0 || deck.length < remaining) return;

    triggerRevealChime(soundAndHaptics);
    const extra: DrawnCardItem[] = deck.slice(0, remaining).map((cand, idx) => {
      const pos = getPositionLabel(spread, selected.length + idx);
      return {
        card: cand.card,
        isReversed: cand.isReversed,
        positionName: pos.name,
        positionDescription: pos.description,
      };
    });

    const allCards = [...selected, ...extra];
    startNewReading({
      deckType,
      spreadId: spread.id,
      question,
      source: "digital",
      cards: allCards,
    });
    router.push("/yorum");
  };

  const handleProceedToInterpret = () => {
    if (!isComplete) return;
    triggerTapFeedback(soundAndHaptics);
    startNewReading({
      deckType,
      spreadId: spread.id,
      question,
      source: "digital",
      cards: selected,
    });
    router.push("/yorum");
  };

  // Build visible 7-card fan around centerIndex
  const visibleOffsets = [-3, -2, -1, 0, 1, 2, 3];
  const visibleFan = useMemo(() => {
    if (!deck.length) return [];
    return visibleOffsets.map((offset) => {
      const idx =
        (((centerIndex + offset) % deck.length) + deck.length) % deck.length;
      return { offset, candidate: deck[idx] };
    });
  }, [deck, centerIndex]);

  return (
    <div className="min-h-dvh flex flex-col justify-between pb-6">
      {/* Top Bar */}
      <header
        className="sticky top-0 z-20 px-4 h-14 flex items-center justify-between border-b celestial-glass pt-safe"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <button
          type="button"
          onClick={() => router.back()}
          className="w-9 h-9 rounded-full flex items-center justify-center celestial-surface cursor-pointer"
          aria-label="Geri"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="text-sm font-semibold font-serif-celestial">
            {deckType === "katina" ? "Katina Kart Seçme" : "Kart Seçme"}
          </div>
          <div className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
            {spread.shortName}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            triggerTapFeedback(soundAndHaptics);
            setShowHelp(true);
          }}
          className="w-9 h-9 rounded-full flex items-center justify-center celestial-surface cursor-pointer"
          aria-label="Açılım bilgisi"
        >
          <HelpCircle className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
        </button>
      </header>

      {/* Main Prompt & Fan Deck */}
      <div className="flex-1 flex flex-col justify-center px-4 py-4 space-y-5">
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-semibold font-serif-celestial gold-gradient-text">
            Sezgilerine Güven
          </h1>
          <p className="text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
            {isComplete
              ? "Tüm kartlar seçildi. Açılımını yorumlamaya hazırsın."
              : `Soruna odaklan ve ${targetCount} kart seç (${selected.length}/${targetCount})`}
          </p>
          {question && (
            <div
              className="inline-block max-w-xs truncate px-3 py-1 rounded-full text-[11px] border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              “{question}”
            </div>
          )}
        </div>

        {/* Swipeable Curved Fan Stage */}
        {!isComplete ? (
          <div className="space-y-4">
            <motion.div
              className="relative h-56 flex items-center justify-center overflow-hidden touch-pan-y select-none"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -36 || info.velocity.x < -250) {
                  shiftDeck(2);
                } else if (info.offset.x > 36 || info.velocity.x > 250) {
                  shiftDeck(-2);
                }
              }}
            >
              {visibleFan.map(({ offset, candidate }) => {
                const abs = Math.abs(offset);
                const rotate = offset * 8.5;
                const translateX = offset * 38;
                const translateY = abs * abs * 4.2;
                const scale = 1 - abs * 0.06;
                const zIndex = 10 - abs;

                return (
                  <motion.button
                    key={candidate.card.id}
                    type="button"
                    onClick={() => handlePickCard(candidate)}
                    animate={{
                      x: translateX,
                      y: translateY,
                      rotate,
                      scale,
                    }}
                    whileHover={{ y: translateY - 10, scale: scale + 0.03 }}
                    whileTap={{ scale: scale - 0.04 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    style={{ zIndex }}
                    className="absolute w-28 h-44 rounded-xl focus:outline-none cursor-pointer"
                    aria-label="Kapalı tarot kartı seç"
                  >
                    <TarotCardBack deck={deckType} className="w-full h-full shadow-2xl" />
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Swipe Navigation Controls */}
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => shiftDeck(-2)}
                className="w-9 h-9 rounded-full celestial-surface flex items-center justify-center cursor-pointer"
                aria-label="Sola kaydır"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
                Kaydır ve dokunarak seç
              </span>
              <button
                type="button"
                onClick={() => shiftDeck(2)}
                className="w-9 h-9 rounded-full celestial-surface flex items-center justify-center cursor-pointer"
                aria-label="Sağa kaydır"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-6 space-y-3"
          >
            <button
              type="button"
              onClick={handleProceedToInterpret}
              className="px-7 py-3.5 rounded-2xl gold-pill-btn text-sm flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Açılımı Yorumla
            </button>
          </motion.div>
        )}
      </div>

      {/* Bottom Slots */}
      <section className="px-4 space-y-3">
        <div
          className={`grid gap-2.5 ${
            targetCount === 1
              ? "grid-cols-1 max-w-[112px] mx-auto"
              : targetCount <= 3
              ? "grid-cols-3"
              : targetCount <= 5
              ? "grid-cols-5"
              : "grid-cols-5"
          }`}
        >
          {Array.from({ length: targetCount }).map((_, idx) => {
            const item = selected[idx];
            const pos = getPositionLabel(spread, idx);

            return (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-full aspect-[108/180] rounded-xl border border-dashed flex items-center justify-center overflow-hidden relative"
                  style={{
                    borderColor: item
                      ? "var(--border-strong)"
                      : "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface)",
                  }}
                >
                  {item ? (
                    <motion.div
                      initial={{ opacity: 0, y: -12, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="w-full h-full"
                    >
                      <TarotCardImage
                        card={item.card}
                        isReversed={item.isReversed}
                        showReversedBadge={targetCount <= 5}
                        className="w-full h-full"
                      />
                    </motion.div>
                  ) : (
                    <span
                      className="text-[11px] font-medium opacity-55"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      {idx + 1}
                    </span>
                  )}
                </div>
                <span
                  className="text-[10px] text-center leading-tight line-clamp-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item ? item.card.nameTr : pos.name}
                </span>
              </div>
            );
          })}
        </div>

        {!isComplete && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={handleAutoComplete}
              className="px-4 py-2 rounded-full celestial-surface text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              style={{ color: "var(--accent-gold)" }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              Kalanları Otomatik Çek
            </button>
          </div>
        )}
      </section>

      {/* Help Modal */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/75 backdrop-blur-sm"
            onClick={() => setShowHelp(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm celestial-surface rounded-3xl p-5 space-y-3 max-h-[80dvh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold font-serif-celestial">
                  {spread.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowHelp(false)}
                  className="p-1 rounded-full celestial-elevated cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {spread.description}
              </p>
              <div className="space-y-2 pt-1">
                {spread.positions.map((pos) => (
                  <div
                    key={pos.index}
                    className="p-2.5 rounded-xl celestial-elevated text-xs space-y-0.5"
                  >
                    <div className="font-semibold" style={{ color: "var(--accent-gold)" }}>
                      {pos.index}. {pos.name}
                    </div>
                    <div style={{ color: "var(--text-secondary)" }}>
                      {pos.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CardSelectionPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center text-sm">
          Deste hazırlanıyor...
        </div>
      }
    >
      <CardSelectionInner />
    </Suspense>
  );
}
