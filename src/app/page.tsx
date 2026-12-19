"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronRight,
  Heart,
  Layers,
  Shuffle,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import {
  FEATURED_SPREADS,
  KATINA_SPREADS,
  OTHER_SPREADS,
  SpreadDefinition,
  getPositionLabel,
} from "@/data/spreads";
import { DeckType, drawRandomFromDeck } from "@/data/decks";
import { useReading } from "@/context/ReadingContext";
import { useSettings } from "@/context/SettingsContext";
import { triggerRevealChime, triggerTapFeedback } from "@/lib/feedback";
import { SpreadIcon, SunMoonEmblem } from "@/components/CelestialArtwork";

export default function HomePage() {
  const router = useRouter();
  const { activeDeck, setActiveDeck, question, setQuestion, startNewReading } =
    useReading();
  const { soundAndHaptics, allowReversed } = useSettings();
  const [selectedSpread, setSelectedSpread] = useState<SpreadDefinition | null>(
    null
  );
  const [showAllSpreads, setShowAllSpreads] = useState(false);

  const isKatina = activeDeck === "katina";

  const handleSwitchDeck = (deck: DeckType) => {
    if (deck === activeDeck) return;
    triggerTapFeedback(soundAndHaptics);
    setActiveDeck(deck);
  };

  const openSpreadSheet = (spread: SpreadDefinition) => {
    triggerTapFeedback(soundAndHaptics);
    setSelectedSpread(spread);
  };

  const handleManualSelect = (spread: SpreadDefinition) => {
    triggerTapFeedback(soundAndHaptics);
    setSelectedSpread(null);
    router.push(`/secim?spread=${spread.id}&deck=${spread.deck}`);
  };

  const handleAutoDraw = (spread: SpreadDefinition) => {
    triggerRevealChime(soundAndHaptics);
    const drawn = drawRandomFromDeck(
      spread.deck,
      spread.cardCount,
      allowReversed
    ).map((item, index) => {
      const pos = getPositionLabel(spread, index);
      return {
        card: item.card,
        isReversed: item.isReversed,
        positionName: pos.name,
        positionDescription: pos.description,
      };
    });
    startNewReading({
      deckType: spread.deck,
      spreadId: spread.id,
      question,
      source: "auto",
      cards: drawn,
    });
    setSelectedSpread(null);
    router.push("/yorum");
  };

  const handlePhotoSpread = (spread: SpreadDefinition) => {
    triggerTapFeedback(soundAndHaptics);
    setSelectedSpread(null);
    router.push(`/fotograf?spread=${spread.id}&deck=${spread.deck}`);
  };

  const katinaFeatured = KATINA_SPREADS.slice(0, 4);
  const katinaShah = KATINA_SPREADS[4];

  return (
    <div className="px-4 pt-5 pb-6 space-y-5">
      {/* Hero Banner */}
      <section className="text-center space-y-2.5 pt-0.5">
        <div className="flex justify-center">
          <SunMoonEmblem className="w-11 h-11" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-[26px] font-semibold leading-tight font-serif-celestial">
            {isKatina ? (
              <>
                Aşk, Tutku ve{" "}
                <span className="gold-gradient-text">İlişkilerin Aynası</span>
              </>
            ) : (
              <>
                Gecenin ve Gündüzün{" "}
                <span className="gold-gradient-text">Rehberliği</span>
              </>
            )}
          </h1>
          <p
            className="text-xs sm:text-sm max-w-xs mx-auto leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {isKatina
              ? "Katina Aşk Destesi ile duyguları, gizli kalanları ve gidişatı keşfet."
              : "Niyetine odaklan; fiziksel desteni fotoğrafla ya da dijital kartlarını çek."}
          </p>
        </div>
      </section>

      {/* Deck Switcher Segmented Pill */}
      <section>
        <div
          className="celestial-surface rounded-2xl p-1 grid grid-cols-2 gap-1"
          role="tablist"
          aria-label="Deste seçimi"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isKatina}
            onClick={() => handleSwitchDeck("tarot")}
            className={`py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              !isKatina ? "gold-pill-btn" : ""
            }`}
            style={
              isKatina ? { color: "var(--text-secondary)" } : undefined
            }
          >
            <Sparkles className="w-3.5 h-3.5" />
            Tarot (78)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isKatina}
            onClick={() => handleSwitchDeck("katina")}
            className={`py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              isKatina ? "gold-pill-btn" : ""
            }`}
            style={
              !isKatina ? { color: "var(--text-secondary)" } : undefined
            }
          >
            <Heart className="w-3.5 h-3.5" />
            Katina (65)
          </button>
        </div>
      </section>

      {/* Optional Question Field */}
      <section>
        <div className="celestial-surface rounded-2xl p-3 flex items-center gap-2.5">
          <Sparkles
            className="w-4 h-4 shrink-0"
            style={{ color: "var(--accent-gold)" }}
          />
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              isKatina
                ? "Aklındaki kişi veya ilişkin için niyetin... (Opsiyonel)"
                : "Bugün ne sormak istiyorsun? (Opsiyonel)"
            }
            className="w-full bg-transparent text-sm outline-none placeholder:opacity-65"
            style={{ color: "var(--text-primary)" }}
          />
          {question && (
            <button
              type="button"
              onClick={() => setQuestion("")}
              aria-label="Soruyu temizle"
              className="p-1 rounded-full opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </section>

      {/* Primary Two Action Buttons */}
      <section className="space-y-2.5">
        <button
          type="button"
          onClick={() => {
            triggerTapFeedback(soundAndHaptics);
            router.push(`/fotograf?deck=${activeDeck}`);
          }}
          className="w-full celestial-surface rounded-2xl p-4 flex items-center justify-between text-left active:scale-[0.99] transition-transform cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border shrink-0"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-gold)",
              }}
            >
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">
                {isKatina
                  ? "Katina Kartlarını Fotoğrafla"
                  : "Kartlarını Fotoğrafla"}
              </div>
              <div
                className="text-xs mt-0.5"
                style={{ color: "var(--text-secondary)" }}
              >
                {isKatina
                  ? "Orijinal fiziksel desteden tek karede algıla"
                  : "Tek fotoğraftan çoklu kart & düzen algıla"}
              </div>
            </div>
          </div>
          <ChevronRight
            className="w-5 h-5 shrink-0"
            style={{ color: "var(--accent-gold)" }}
          />
        </button>

        <button
          type="button"
          onClick={() =>
            openSpreadSheet(isKatina ? katinaFeatured[2] : FEATURED_SPREADS[1])
          }
          className="w-full celestial-surface rounded-2xl p-4 flex items-center justify-between text-left active:scale-[0.99] transition-transform cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border shrink-0"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-gold)",
              }}
            >
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">
                {isKatina ? "Dijital Katina Açılımı" : "Dijital Açılım Yap"}
              </div>
              <div
                className="text-xs mt-0.5"
                style={{ color: "var(--text-secondary)" }}
              >
                Yelpazeden kart seç veya otomatik çek
              </div>
            </div>
          </div>
          <ChevronRight
            className="w-5 h-5 shrink-0"
            style={{ color: "var(--accent-gold)" }}
          />
        </button>
      </section>

      {/* Spreads Section */}
      {isKatina ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-base font-semibold font-serif-celestial tracking-wide">
              Katina Açılımları
            </h2>
            <span
              className="text-[11px] font-medium"
              style={{ color: "var(--accent-gold)" }}
            >
              Özel Ay & Güneş Destesi
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {katinaFeatured.map((spread) => (
              <button
                key={spread.id}
                type="button"
                onClick={() => openSpreadSheet(spread)}
                className="celestial-surface rounded-2xl p-4 flex flex-col items-center text-center gap-2.5 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <SpreadIcon icon={spread.icon} className="w-12 h-12" />
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold font-serif-celestial">
                    {spread.shortName}
                  </div>
                  <div
                    className="text-[11px] leading-tight"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {spread.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {katinaShah && (
            <button
              type="button"
              onClick={() => openSpreadSheet(katinaShah)}
              className="w-full celestial-surface rounded-2xl p-4 flex items-center justify-between text-left active:scale-[0.99] transition-transform cursor-pointer"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <div className="flex items-center gap-3.5">
                <SpreadIcon icon={katinaShah.icon} className="w-12 h-12 shrink-0" />
                <div>
                  <div className="text-sm font-semibold font-serif-celestial gold-gradient-text">
                    {katinaShah.name}
                  </div>
                  <div
                    className="text-xs mt-0.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {katinaShah.subtitle} • 3×3 Şah Düzeni
                  </div>
                </div>
              </div>
              <ChevronRight
                className="w-5 h-5 shrink-0"
                style={{ color: "var(--accent-gold)" }}
              />
            </button>
          )}
        </section>
      ) : (
        <>
          {/* Featured 2x2 Classic Tarot Spreads Grid */}
          <section className="space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-base font-semibold font-serif-celestial tracking-wide">
                Klasik Açılımlar
              </h2>
              <span
                className="text-[11px] font-medium"
                style={{ color: "var(--accent-gold)" }}
              >
                Rider–Waite–Smith
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {FEATURED_SPREADS.map((spread) => (
                <button
                  key={spread.id}
                  type="button"
                  onClick={() => openSpreadSheet(spread)}
                  className="celestial-surface rounded-2xl p-4 flex flex-col items-center text-center gap-2.5 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <SpreadIcon icon={spread.icon} className="w-12 h-12" />
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold font-serif-celestial">
                      {spread.shortName}
                    </div>
                    <div
                      className="text-[11px] leading-tight"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {spread.subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Other Classic Spreads */}
          <section className="space-y-2.5">
            <button
              type="button"
              onClick={() => {
                triggerTapFeedback(soundAndHaptics);
                setShowAllSpreads((prev) => !prev);
              }}
              className="w-full flex items-center justify-between px-1 py-1 text-left cursor-pointer"
            >
              <span className="text-sm font-semibold font-serif-celestial flex items-center gap-2">
                <Layers className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
                Diğer Klasik Açılımlar ({OTHER_SPREADS.length})
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: "var(--accent-gold)" }}
              >
                {showAllSpreads ? "Gizle" : "Tümünü Gör"}
              </span>
            </button>

            <div className="space-y-2">
              {(showAllSpreads ? OTHER_SPREADS : OTHER_SPREADS.slice(0, 3)).map(
                (spread) => (
                  <button
                    key={spread.id}
                    type="button"
                    onClick={() => openSpreadSheet(spread)}
                    className="w-full celestial-surface rounded-2xl px-3.5 py-3 flex items-center justify-between text-left active:scale-[0.99] transition-transform cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <SpreadIcon icon={spread.icon} className="w-9 h-9 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold">{spread.shortName}</div>
                        <div
                          className="text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {spread.subtitle}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    />
                  </button>
                )
              )}
            </div>
          </section>
        </>
      )}

      {/* Spread Action Bottom Sheet */}
      <AnimatePresence>
        {selectedSpread && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedSpread(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md celestial-surface rounded-t-3xl p-5 pb-8 pb-safe max-h-[85dvh] overflow-y-auto space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <SpreadIcon icon={selectedSpread.icon} className="w-11 h-11" />
                  <div>
                    <h3 className="text-lg font-semibold font-serif-celestial">
                      {selectedSpread.name}
                    </h3>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {selectedSpread.deck === "katina" ? "Katina • " : "Tarot • "}
                      {selectedSpread.cardCount} Kart • {selectedSpread.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpread(null)}
                  className="p-1.5 rounded-full celestial-elevated cursor-pointer"
                  aria-label="Kapat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {selectedSpread.description}
              </p>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleManualSelect(selectedSpread)}
                  className="w-full py-3.5 px-4 rounded-2xl gold-pill-btn text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Sezgilerinle Kart Seç (Yelpaze)
                </button>

                <button
                  type="button"
                  onClick={() => handleAutoDraw(selectedSpread)}
                  className="w-full py-3 px-4 rounded-2xl celestial-elevated text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
                  Otomatik Çek ve Hemen Yorumla
                </button>

                <button
                  type="button"
                  onClick={() => handlePhotoSpread(selectedSpread)}
                  className="w-full py-3 px-4 rounded-2xl celestial-elevated text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
                  Bu Açılımı Masadan Fotoğrafla
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
