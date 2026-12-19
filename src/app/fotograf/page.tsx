"use client";

import React, { Suspense, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  ChevronLeft,
  ImagePlus,
  Plus,
  RefreshCw,
  RotateCw,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { getPositionLabel, getSpreadById, getSpreadsForDeck } from "@/data/spreads";
import { DeckType, getAnyCardById, getDeckCards } from "@/data/decks";
import { TarotCard } from "@/data/tarot-deck";
import { useReading } from "@/context/ReadingContext";
import { useSettings } from "@/context/SettingsContext";
import { compressImageForVision } from "@/lib/image-compress";
import { triggerRevealChime, triggerTapFeedback } from "@/lib/feedback";
import { TarotCardImage } from "@/components/TarotCardImage";

interface EditableDetectedCard {
  uid: string;
  card: TarotCard;
  isReversed: boolean;
  confidence?: "high" | "medium" | "low";
  notes?: string;
}

function PhotoDetectInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSpreadParam = searchParams.get("spread") || "auto";
  const initialDeckParam = searchParams.get("deck");

  const { activeDeck, question, setQuestion, startNewReading } = useReading();
  const { soundAndHaptics } = useSettings();

  const [deckType, setDeckType] = useState<DeckType>(
    initialDeckParam === "katina" || initialDeckParam === "tarot"
      ? initialDeckParam
      : activeDeck
  );
  const isKatina = deckType === "katina";

  const deckSpreads = useMemo(() => getSpreadsForDeck(deckType), [deckType]);
  const currentDeckCards = useMemo(() => getDeckCards(deckType), [deckType]);

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [selectedSpreadId, setSelectedSpreadId] =
    useState<string>(initialSpreadParam);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sizeInfo, setSizeInfo] = useState<string | null>(null);
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [detectedCards, setDetectedCards] = useState<EditableDetectedCard[]>([]);
  const [layoutSummary, setLayoutSummary] = useState<string | null>(null);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  // Card picker modal state (null = closed, 'add' = adding new card, index = replacing card at index)
  const [pickerTarget, setPickerTarget] = useState<"add" | number | null>(null);
  const [pickerQuery, setPickerQuery] = useState("");

  const handleSwitchDeck = (nextDeck: DeckType) => {
    if (nextDeck === deckType) return;
    triggerTapFeedback(soundAndHaptics);
    setDeckType(nextDeck);
    setSelectedSpreadId("auto");
    setDetectedCards([]);
    setLayoutSummary(null);
    setHasAnalyzed(false);
    setError(null);
  };

  const filteredDeck = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    if (!q) return currentDeckCards;
    return currentDeckCards.filter(
      (c) =>
        c.nameTr.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.numeral.toLowerCase().includes(q) ||
        (c.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false)
    );
  }, [pickerQuery, currentDeckCards]);

  const effectiveSpread = useMemo(() => {
    if (selectedSpreadId !== "auto") return getSpreadById(selectedSpreadId);
    const count = detectedCards.length;
    if (isKatina) {
      if (count === 1) return getSpreadById("katina-tek-kart");
      if (count === 3) return getSpreadById("katina-uc-kart");
      if (count === 5) return getSpreadById("katina-ask");
      if (count === 7) return getSpreadById("katina-donus");
      if (count === 9) return getSpreadById("katina-buyuk-sah");
      return getSpreadById("katina-serbest");
    }
    if (count === 1) return getSpreadById("tek-kart");
    if (count === 3) return getSpreadById("uc-kart");
    if (count === 10) return getSpreadById("kelt-haci");
    return getSpreadById("serbest");
  }, [selectedSpreadId, detectedCards.length, isKatina]);

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    triggerTapFeedback(soundAndHaptics);
    setError(null);
    setDetecting(true);
    setHasAnalyzed(false);

    try {
      const compressed = await compressImageForVision(file);
      setPreviewUrl(compressed.previewUrl);
      setSizeInfo(
        `Optimize edildi: ${compressed.originalKB} KB → ${compressed.compressedKB} KB`
      );

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);
      let res: Response;
      try {
        res = await fetch("/api/detect-cards", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            deckType,
            imageBase64: compressed.base64,
            mimeType: compressed.mimeType,
            expectedSpreadId: selectedSpreadId,
          }),
        });
      } finally {
        clearTimeout(timeoutId);
      }

      const rawText = await res.text();
      let data: {
        cards?: Array<{
          cardId: string;
          isReversed: boolean;
          positionOrder: number;
          confidence?: "high" | "medium" | "low";
          notes?: string;
        }>;
        suggestedSpreadId?: string;
        layoutSummary?: string;
        error?: string;
      } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(
          res.ok
            ? "Sunucudan beklenmeyen bir yanıt alındı."
            : `Sunucu hatası (${res.status}). Lütfen tekrar dene.`
        );
      }

      if (!res.ok) {
        throw new Error(data.error || "Kartlar algılanamadı.");
      }

      const mapped: EditableDetectedCard[] = (data.cards ?? [])
        .map((item, idx) => {
          const card = getAnyCardById(item.cardId);
          if (!card) return null;
          return {
            uid: `${card.id}-${Date.now()}-${idx}`,
            card,
            isReversed: item.isReversed,
            confidence: item.confidence,
            notes: item.notes,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      setDetectedCards(mapped);
      setLayoutSummary(
        data.layoutSummary ||
          `${mapped.length} kart tespit edildi. Doğruluğunu kontrol edip onaylayabilirsin.`
      );
      if (selectedSpreadId === "auto" && data.suggestedSpreadId) {
        setSelectedSpreadId(data.suggestedSpreadId);
      }
      setHasAnalyzed(true);
      triggerRevealChime(soundAndHaptics);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError(
          "İstek zaman aşımına uğradı. Lütfen tekrar dene."
        );
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Fotoğraf işlenirken bir hata oluştu."
        );
      }
    } finally {
      setDetecting(false);
    }
  };

  const toggleOrientation = (index: number) => {
    triggerTapFeedback(soundAndHaptics);
    setDetectedCards((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, isReversed: !item.isReversed } : item
      )
    );
  };

  const moveCard = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= detectedCards.length) return;
    triggerTapFeedback(soundAndHaptics);
    setDetectedCards((prev) => {
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const removeCard = (index: number) => {
    triggerTapFeedback(soundAndHaptics);
    setDetectedCards((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSelectPickerCard = (card: TarotCard) => {
    triggerTapFeedback(soundAndHaptics);
    if (pickerTarget === "add") {
      setDetectedCards((prev) => [
        ...prev,
        {
          uid: `${card.id}-${Date.now()}`,
          card,
          isReversed: false,
          confidence: "high",
        },
      ]);
    } else if (typeof pickerTarget === "number") {
      setDetectedCards((prev) =>
        prev.map((item, i) => (i === pickerTarget ? { ...item, card } : item))
      );
    }
    setPickerTarget(null);
    setPickerQuery("");
  };

  const handleConfirmAndInterpret = () => {
    if (!detectedCards.length) return;
    triggerRevealChime(soundAndHaptics);
    const finalSpread =
      selectedSpreadId === "auto" ? effectiveSpread : getSpreadById(selectedSpreadId);

    startNewReading({
      deckType,
      spreadId: finalSpread.id,
      question,
      source: "photo",
      photoPreviewUrl: previewUrl,
      cards: detectedCards.map((item, idx) => {
        const pos = getPositionLabel(finalSpread, idx);
        return {
          card: item.card,
          isReversed: item.isReversed,
          positionName: pos.name,
          positionDescription: pos.description,
        };
      }),
    });
    router.push("/yorum");
  };

  return (
    <div className="min-h-dvh flex flex-col pb-10">
      {/* Header */}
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
            Fotoğraftan Kart Tanıma
          </div>
          <div className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
            {isKatina ? "Katina Aşk Destesi" : "Rider–Waite–Smith"}
          </div>
        </div>
        <div className="w-9" />
      </header>

      <div className="px-4 pt-4 space-y-4">
        {/* Hidden File Inputs */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFileSelected}
        />
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelected}
        />

        {/* Deck Switcher */}
        <div
          className="celestial-surface rounded-2xl p-1 grid grid-cols-2 gap-1"
          role="tablist"
          aria-label="Fotoğraf deste seçimi"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isKatina}
            onClick={() => handleSwitchDeck("tarot")}
            className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              !isKatina ? "gold-pill-btn" : ""
            }`}
            style={isKatina ? { color: "var(--text-secondary)" } : undefined}
          >
            Tarot (RWS)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isKatina}
            onClick={() => handleSwitchDeck("katina")}
            className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              isKatina ? "gold-pill-btn" : ""
            }`}
            style={!isKatina ? { color: "var(--text-secondary)" } : undefined}
          >
            Katina (Orijinal Deste)
          </button>
        </div>

        {/* Question + Spread Selection */}
        <div className="celestial-surface rounded-2xl p-3.5 space-y-3">
          <div>
            <label
              className="block text-[11px] font-medium mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              Sorun veya Niyetin (Opsiyonel)
            </label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={
                isKatina
                  ? "Örn: Aramızdaki mesafenin sebebi ve gidişatı ne?"
                  : "Örn: Kariyerimdeki bu değişim neyi işaret ediyor?"
              }
              className="w-full px-3 py-2 rounded-xl text-sm outline-none border"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            />
          </div>

          <div>
            <label
              className="block text-[11px] font-medium mb-1"
              style={{ color: "var(--text-secondary)" }}
            >
              Masadaki Açılım Düzeni
            </label>
            <select
              value={selectedSpreadId}
              onChange={(e) => setSelectedSpreadId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none border"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <option value="auto">Otomatik Algıla (Önerilen)</option>
              {deckSpreads.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} {s.cardCount > 0 ? `(${s.cardCount} kart)` : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Upload / Camera Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={detecting}
            onClick={() => cameraInputRef.current?.click()}
            className="celestial-surface rounded-2xl p-4 flex flex-col items-center gap-2 text-center active:scale-[0.98] transition-transform cursor-pointer disabled:opacity-50"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-gold)",
              }}
            >
              <Camera className="w-5 h-5" />
            </div>
            <div className="text-xs font-semibold">Kamera ile Çek</div>
          </button>

          <button
            type="button"
            disabled={detecting}
            onClick={() => galleryInputRef.current?.click()}
            className="celestial-surface rounded-2xl p-4 flex flex-col items-center gap-2 text-center active:scale-[0.98] transition-transform cursor-pointer disabled:opacity-50"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-gold)",
              }}
            >
              <ImagePlus className="w-5 h-5" />
            </div>
            <div className="text-xs font-semibold">Galeriden Yükle</div>
          </button>
        </div>

        {/* Tips when no photo yet */}
        {!previewUrl && !detecting && (
          <div
            className="rounded-2xl p-3.5 border text-xs space-y-1.5 leading-relaxed"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <div className="font-semibold" style={{ color: "var(--accent-gold)" }}>
              En iyi tanıma için ipucu
            </div>
            <p>
              {isKatina
                ? "Orijinal basılı Katina destesi kartlarını tek karede üstten çek; isimleri, elementleri ve düz/ters yönleri otomatik algılanır. Onay ekranında dilediğin kartı kolayca değiştirebilirsin."
                : "Kartların tamamını tek karede üstten çek; yansıma ve gölgeyi azalt. Düz ve ters duruşları yapay zeka otomatik olarak ayırt eder, ardından onay ekranında tek dokunuşla düzeltebilirsin."}
            </p>
          </div>
        )}

        {/* Photo Preview + Scanning Overlay */}
        {previewUrl && (
          <div className="celestial-surface rounded-2xl p-3 space-y-2">
            <div className="relative rounded-xl overflow-hidden max-h-64 flex items-center justify-center bg-black/30">
              <img
                src={previewUrl}
                alt="Yüklenen tarot masası"
                className="w-full max-h-64 object-contain"
              />
              {detecting && (
                <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 text-white">
                  <RefreshCw className="w-7 h-7 animate-spin text-[#F3E5AB]" />
                  <span className="text-xs font-medium">
                    Kartlar ve ters/düz yönleri taranıyor...
                  </span>
                </div>
              )}
            </div>
            {sizeInfo && (
              <div
                className="text-[11px] text-center"
                style={{ color: "var(--text-secondary)" }}
              >
                {sizeInfo}
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="rounded-2xl p-3.5 border border-rose-500/40 bg-rose-500/10 text-xs text-rose-300 space-y-2">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => setPickerTarget("add")}
              className="underline font-semibold"
            >
              İstersen kartları elle de ekleyebilirsin
            </button>
          </div>
        )}

        {/* Confirmation & Correction Screen */}
        {(hasAnalyzed || detectedCards.length > 0) && !detecting && (
          <section className="space-y-3 pt-1">
            <div className="celestial-surface rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold font-serif-celestial gold-gradient-text">
                  Onay & Kontrol Ekranı
                </h2>
                <span
                  className="text-[11px] px-2.5 py-0.5 rounded-full border"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--accent-gold)",
                  }}
                >
                  {detectedCards.length} Kart
                </span>
              </div>
              {layoutSummary && (
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {layoutSummary}
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              {detectedCards.map((item, idx) => {
                const pos = getPositionLabel(effectiveSpread, idx);
                return (
                  <div
                    key={item.uid}
                    className="celestial-surface rounded-2xl p-3 flex items-center gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        triggerTapFeedback(soundAndHaptics);
                        setPickerTarget(idx);
                      }}
                      className="w-14 shrink-0 cursor-pointer"
                      title="Kartı değiştir"
                    >
                      <TarotCardImage
                        card={item.card}
                        isReversed={item.isReversed}
                        showReversedBadge={false}
                      />
                    </button>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div
                        className="text-[11px] font-medium"
                        style={{ color: "var(--accent-gold)" }}
                      >
                        {idx + 1}. {pos.name}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          triggerTapFeedback(soundAndHaptics);
                          setPickerTarget(idx);
                        }}
                        className="text-sm font-semibold text-left truncate block w-full hover:underline cursor-pointer"
                      >
                        {item.card.nameTr}{" "}
                        <span
                          className="text-xs font-normal"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          ({item.card.nameEn})
                        </span>
                      </button>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => toggleOrientation(idx)}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium border flex items-center gap-1 cursor-pointer"
                          style={{
                            backgroundColor: item.isReversed
                              ? "var(--accent-soft)"
                              : "var(--bg-elevated)",
                            borderColor: item.isReversed
                              ? "var(--accent-gold)"
                              : "var(--border-subtle)",
                            color: item.isReversed
                              ? "var(--accent-gold)"
                              : "var(--text-primary)",
                          }}
                        >
                          <RotateCw className="w-3 h-3" />
                          {item.isReversed ? "Ters (Baş Aşağı)" : "Düz"}
                        </button>
                      </div>
                    </div>

                    {/* Reorder & Delete Controls */}
                    <div className="flex flex-col items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveCard(idx, -1)}
                        className="p-1 rounded-lg celestial-elevated disabled:opacity-30 cursor-pointer"
                        aria-label="Yukarı taşı"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === detectedCards.length - 1}
                        onClick={() => moveCard(idx, 1)}
                        className="p-1 rounded-lg celestial-elevated disabled:opacity-30 cursor-pointer"
                        aria-label="Aşağı taşı"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCard(idx)}
                        className="p-1 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        aria-label="Kartı kaldır"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  triggerTapFeedback(soundAndHaptics);
                  setPickerTarget("add");
                }}
                className="px-4 py-3 rounded-2xl celestial-surface text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
                Kart Ekle
              </button>

              <button
                type="button"
                disabled={!detectedCards.length}
                onClick={handleConfirmAndInterpret}
                className="flex-1 py-3 px-4 rounded-2xl gold-pill-btn text-sm flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Onayla ve Yorumla
              </button>
            </div>
          </section>
        )}
      </div>

      {/* Searchable 78-Card Modal Picker */}
      <AnimatePresence>
        {pickerTarget !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm"
            onClick={() => setPickerTarget(null)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md celestial-surface rounded-t-3xl p-4 h-[78dvh] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold font-serif-celestial flex items-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
                  {pickerTarget === "add" ? "Destedeki Kartı Ekle" : "Kartı Değiştir"}
                </h3>
                <button
                  type="button"
                  onClick={() => setPickerTarget(null)}
                  className="p-1.5 rounded-full celestial-elevated cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative">
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="text"
                  value={pickerQuery}
                  onChange={(e) => setPickerQuery(e.target.value)}
                  placeholder="Kart adı ara (örn: Güneş, Kupa İkilisi, Fool)..."
                  autoFocus
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm outline-none border"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="flex-1 overflow-y-auto grid grid-cols-3 gap-2.5 pb-4">
                {filteredDeck.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelectPickerCard(card)}
                    className="flex flex-col items-center gap-1 p-1.5 rounded-xl celestial-elevated text-center cursor-pointer"
                  >
                    <TarotCardImage card={card} className="w-full" showReversedBadge={false} />
                    <span className="text-[11px] font-medium leading-tight line-clamp-2">
                      {card.nameTr}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PhotoDetectPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center text-sm">
          Kamera modülü hazırlanıyor...
        </div>
      }
    >
      <PhotoDetectInner />
    </Suspense>
  );
}
