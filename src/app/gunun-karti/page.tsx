"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Bell, BellOff, Sparkles } from "lucide-react";
import { TarotCard, drawRandomCards, getCardById } from "@/data/tarot-deck";
import { useReading } from "@/context/ReadingContext";
import { useSettings } from "@/context/SettingsContext";
import {
  triggerCardFlipFeedback,
  triggerRevealChime,
  triggerTapFeedback,
} from "@/lib/feedback";
import { TarotCardBack } from "@/components/CelestialArtwork";
import { TarotCardImage } from "@/components/TarotCardImage";

const DAILY_STORAGE_KEY = "ay_gunes_daily_card_v1";

interface StoredDailyCard {
  date: string;
  cardId: string;
  isReversed: boolean;
}

export default function DailyCardPage() {
  const router = useRouter();
  const { startNewReading } = useReading();
  const {
    soundAndHaptics,
    allowReversed,
    dailyReminderEnabled,
    setDailyReminderEnabled,
  } = useSettings();

  const [card, setCard] = useState<TarotCard | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    try {
      const raw = localStorage.getItem(DAILY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDailyCard;
        if (parsed.date === today) {
          const found = getCardById(parsed.cardId);
          if (found) {
            setCard(found);
            setIsReversed(Boolean(parsed.isReversed));
            setRevealed(true);
            return;
          }
        }
      }
    } catch {
      // Ignore storage errors
    }

    const [drawn] = drawRandomCards(1, allowReversed);
    setCard(drawn.card);
    setIsReversed(drawn.isReversed);
    setRevealed(false);
  }, [allowReversed]);

  const handleReveal = () => {
    if (!card || revealed) return;
    triggerCardFlipFeedback(soundAndHaptics);
    setTimeout(() => triggerRevealChime(soundAndHaptics), 180);
    setRevealed(true);

    const today = new Date().toISOString().slice(0, 10);
    try {
      const payload: StoredDailyCard = {
        date: today,
        cardId: card.id,
        isReversed,
      };
      localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage error
    }
  };

  const handleDeepInterpret = () => {
    if (!card) return;
    triggerTapFeedback(soundAndHaptics);
    startNewReading({
      spreadId: "tek-kart",
      question: "Bugünün enerjisi ve bana rehberliği nedir?",
      source: "daily",
      cards: [
        {
          card,
          isReversed,
          positionName: "Günün Kartı",
          positionDescription: "Bugünkü odağın ve içsel rehberliğin.",
        },
      ],
    });
    router.push("/yorum");
  };

  const handleReminderToggle = () => {
    triggerTapFeedback(soundAndHaptics);
    if (!dailyReminderEnabled) {
      setDailyReminderEnabled(true);
      if (typeof Notification !== "undefined" && Notification.permission === "default") {
        Notification.requestPermission().catch(() => {});
      }
    } else {
      setDailyReminderEnabled(false);
    }
  };

  return (
    <div className="px-4 pt-6 pb-8 flex flex-col items-center text-center space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold font-serif-celestial gold-gradient-text">
          Günün Kartı
        </h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          {revealed
            ? "Bugünkü içsel rehberliğin"
            : "Niyetine odaklan ve kartı açmak için dokun"}
        </p>
      </div>

      {/* 3D Card Flip Stage */}
      <div className="perspective-1000 w-52 sm:w-56 aspect-[108/180]">
        <motion.div
          animate={{ rotateY: revealed ? 180 : 0 }}
          transition={{ duration: 0.7, type: "spring", stiffness: 120, damping: 16 }}
          onClick={handleReveal}
          className="relative w-full h-full preserve-3d cursor-pointer"
        >
          {/* Card Back */}
          <div className="absolute inset-0 backface-hidden">
            <TarotCardBack className="w-full h-full shadow-2xl" />
          </div>

          {/* Card Front */}
          <div className="absolute inset-0 backface-hidden rotate-y-180">
            {card && (
              <TarotCardImage
                card={card}
                isReversed={isReversed}
                className="w-full h-full"
              />
            )}
          </div>
        </motion.div>
      </div>

      {/* Daily Card Details */}
      {revealed && card ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm space-y-4"
        >
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold font-serif-celestial tracking-wide gold-gradient-text">
              {card.nameTr.toUpperCase()} • {card.numeral}
              {isReversed ? " (TERS)" : ""}
            </h2>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {(isReversed ? card.keywordsReversed : card.keywordsUpright).join(
                " • "
              )}
            </p>
          </div>

          <p
            className="text-sm leading-relaxed celestial-surface rounded-2xl p-4"
            style={{ color: "var(--text-primary)" }}
          >
            {isReversed ? card.dailyMessageReversed : card.dailyMessageUpright}
          </p>

          <button
            type="button"
            onClick={handleDeepInterpret}
            className="w-full py-3.5 px-5 rounded-2xl gold-pill-btn text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Bu Kartı AI ile Derinleştir
          </button>
        </motion.div>
      ) : (
        <button
          type="button"
          onClick={handleReveal}
          className="px-6 py-3 rounded-2xl gold-pill-btn text-sm flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Günün Kartını Çek
        </button>
      )}

      {/* Daily Reminder Quick Pill */}
      <div className="pt-1 w-full max-w-sm">
        <button
          type="button"
          onClick={handleReminderToggle}
          className="w-full celestial-surface rounded-2xl px-4 py-3 flex items-center justify-between text-xs font-medium cursor-pointer"
        >
          <span className="flex items-center gap-2">
            {dailyReminderEnabled ? (
              <Bell className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
            ) : (
              <BellOff className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
            )}
            <span>
              Günlük Hatırlatma{" "}
              <strong style={{ color: "var(--accent-gold)" }}>
                {dailyReminderEnabled ? "Açık" : "Kapalı"}
              </strong>
            </span>
          </span>
          <span
            className="px-2.5 py-1 rounded-full text-[11px] celestial-elevated"
            style={{ color: "var(--text-secondary)" }}
          >
            {dailyReminderEnabled ? "Kapat" : "Aç"}
          </span>
        </button>
      </div>
    </div>
  );
}
