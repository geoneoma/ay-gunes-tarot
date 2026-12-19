"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  Home,
  LayoutGrid,
  MessageCircle,
  RefreshCw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { getSpreadById } from "@/data/spreads";
import {
  DrawnCardItem,
  InterpretationResult,
  useReading,
} from "@/context/ReadingContext";
import { useSettings } from "@/context/SettingsContext";
import { triggerRevealChime, triggerTapFeedback } from "@/lib/feedback";
import { TarotCardImage } from "@/components/TarotCardImage";

export default function InterpretationPage() {
  const router = useRouter();
  const {
    deckType,
    spreadId,
    question,
    cards,
    reading,
    chatMessages,
    suggestedFollowUps,
    setReadingResult,
    appendChatMessage,
    setSuggestedFollowUps,
    resetReading,
  } = useReading();
  const { soundAndHaptics } = useSettings();

  const spread = getSpreadById(spreadId);

  const [loadingInitial, setLoadingInitial] = useState(false);
  const [initialError, setInitialError] = useState<string | null>(null);
  const [followUpInput, setFollowUpInput] = useState("");
  const [sendingFollowUp, setSendingFollowUp] = useState(false);
  const [followUpError, setFollowUpError] = useState<string | null>(null);
  const [zoomedCard, setZoomedCard] = useState<DrawnCardItem | null>(null);
  const [celticGridView, setCelticGridView] = useState(false);
  const [shahGridView, setShahGridView] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fetchedKeyRef = useRef<string | null>(null);

  const cardsKey = cards
    .map((c) => `${c.card.id}:${c.isReversed}:${c.positionName}`)
    .join("|");

  const runInitialInterpret = async () => {
    if (!cards.length) return;
    setLoadingInitial(true);
    setInitialError(null);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);
      let res: Response;
      try {
        res = await fetch("/api/interpret", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            mode: "initial",
            deckType,
            spreadId,
            question,
            cards: cards.map((c) => ({
              cardId: c.card.id,
              isReversed: c.isReversed,
              positionName: c.positionName,
            })),
          }),
        });
      } finally {
        clearTimeout(timeoutId);
      }

      const rawText = await res.text();
      let data: Partial<InterpretationResult> & { error?: string } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(
          res.ok
            ? "Sunucudan beklenmeyen yanıt alındı."
            : `Sunucu zaman aşımı veya hata (${res.status}). Lütfen Tekrar Dene butonuna bas.`
        );
      }

      if (!res.ok) {
        throw new Error(data.error || "Yorum oluşturulamadı.");
      }

      setReadingResult(data as InterpretationResult);
      triggerRevealChime(soundAndHaptics);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setInitialError(
          "Yorumlama zaman aşımına uğradı. Lütfen Tekrar Dene butonuna bas."
        );
      } else {
        setInitialError(
          err instanceof Error
            ? err.message
            : "Yorum alınırken bir sorun oluştu."
        );
      }
    } finally {
      setLoadingInitial(false);
    }
  };

  useEffect(() => {
    if (!cards.length || reading) return;
    if (fetchedKeyRef.current === cardsKey) return;
    fetchedKeyRef.current = cardsKey;
    runInitialInterpret();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardsKey]);

  const handleSendFollowUp = async (textOverride?: string) => {
    const query = (textOverride ?? followUpInput).trim();
    if (!query || sendingFollowUp) return;

    triggerTapFeedback(soundAndHaptics);
    setFollowUpInput("");
    setFollowUpError(null);
    appendChatMessage({ role: "user", content: query });
    setSendingFollowUp(true);

    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 60);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);
      let res: Response;
      try {
        res = await fetch("/api/interpret", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            mode: "followup",
            deckType,
            spreadId,
            question,
            cards: cards.map((c) => ({
              cardId: c.card.id,
              isReversed: c.isReversed,
              positionName: c.positionName,
            })),
            previousReading: reading ?? undefined,
            chatHistory: chatMessages,
            followUpQuestion: query,
          }),
        });
      } finally {
        clearTimeout(timeoutId);
      }

      const rawText = await res.text();
      let data: {
        answer?: string;
        suggestedFollowUps?: string[];
        error?: string;
      } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(
          res.ok
            ? "Sunucudan beklenmeyen yanıt alındı."
            : `Sunucu hatası (${res.status}). Lütfen tekrar dene.`
        );
      }

      if (!res.ok || !data.answer) {
        throw new Error(data.error || "Yanıt alınamadı.");
      }

      appendChatMessage({ role: "assistant", content: data.answer });
      if (data.suggestedFollowUps?.length) {
        setSuggestedFollowUps(data.suggestedFollowUps);
      }
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setFollowUpError("Yanıt zaman aşımına uğradı. Lütfen tekrar dene.");
      } else {
        setFollowUpError(
          err instanceof Error ? err.message : "Devam sorusu yanıtlanamadı."
        );
      }
    } finally {
      setSendingFollowUp(false);
    }
  };

  if (!cards.length) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center space-y-4">
        <Sparkles className="w-10 h-10" style={{ color: "var(--accent-gold)" }} />
        <div className="space-y-1">
          <h1 className="text-xl font-semibold font-serif-celestial">
            Henüz Açılım Başlatılmadı
          </h1>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Açılım yorumunu görmek için ana sayfadan kart seçebilir veya fotoğraf
            yükleyebilirsin.
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="px-6 py-3 rounded-2xl gold-pill-btn text-sm flex items-center gap-2 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col pb-28">
      {/* Top Bar */}
      <header
        className="sticky top-0 z-20 px-4 h-14 flex items-center justify-between border-b celestial-glass pt-safe"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <button
          type="button"
          onClick={() => router.push("/")}
          className="w-9 h-9 rounded-full flex items-center justify-center celestial-surface cursor-pointer"
          aria-label="Ana sayfaya dön"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="text-center min-w-0 px-2">
          <div className="text-sm font-semibold font-serif-celestial truncate">
            {spread.name}
          </div>
          {question && (
            <div
              className="text-[11px] truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              {question}
            </div>
          )}
        </div>

        {spread.id === "kelt-haci" && cards.length === 10 ? (
          <button
            type="button"
            onClick={() => setCelticGridView((v) => !v)}
            className="w-9 h-9 rounded-full flex items-center justify-center celestial-surface cursor-pointer"
            title="Kelt Haçı görünümü"
          >
            <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
          </button>
        ) : spread.id === "katina-buyuk-sah" && cards.length === 9 ? (
          <button
            type="button"
            onClick={() => setShahGridView((v) => !v)}
            className="w-9 h-9 rounded-full flex items-center justify-center celestial-surface cursor-pointer"
            title="3×3 Şah düzeni"
          >
            <LayoutGrid className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              resetReading();
              router.push("/");
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center celestial-surface cursor-pointer"
            title="Yeni açılım"
          >
            <Home className="w-4 h-4" style={{ color: "var(--accent-gold)" }} />
          </button>
        )}
      </header>

      <div className="px-4 pt-4 space-y-5">
        {/* Question pill */}
        {question && (
          <div className="celestial-surface rounded-2xl px-4 py-3 text-center">
            <p className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>
              “{question}”
            </p>
          </div>
        )}

        {/* Cards Showcase */}
        {shahGridView && cards.length === 9 ? (
          <div className="celestial-surface rounded-2xl p-3 space-y-2.5">
            <div className="text-[11px] text-center font-medium" style={{ color: "var(--accent-gold)" }}>
              Büyük Katina / Şah 3×3 Düzeni
            </div>
            <div className="grid grid-cols-3 gap-2">
              {cards.map((item, idx) => (
                <div key={`${item.card.id}-${idx}`} className="flex flex-col items-center text-center gap-1">
                  <TarotCardImage
                    card={item.card}
                    isReversed={item.isReversed}
                    showReversedBadge={false}
                    onClick={() => {
                      triggerTapFeedback(soundAndHaptics);
                      setZoomedCard(item);
                    }}
                    className="w-full"
                  />
                  <span className="text-[9px] leading-tight line-clamp-1" style={{ color: "var(--accent-gold)" }}>
                    {idx + 1}. {item.positionName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : celticGridView && cards.length === 10 ? (
          <div className="celestial-surface rounded-2xl p-3 space-y-2">
            <div className="text-[11px] text-center" style={{ color: "var(--accent-gold)" }}>
              Kelt Haçı Masadaki Düzen
            </div>
            <div className="grid grid-cols-4 gap-2 items-center">
              {/* Left (4) */}
              <div className="col-start-1 row-start-2 flex flex-col items-center">
                <div className="w-14">
                  <TarotCardImage
                    card={cards[3].card}
                    isReversed={cards[3].isReversed}
                    showReversedBadge={false}
                    onClick={() => setZoomedCard(cards[3])}
                  />
                </div>
                <span className="text-[9px] mt-0.5 text-center">4. Yakın Geçmiş</span>
              </div>
              {/* Top (5) */}
              <div className="col-start-2 row-start-1 flex flex-col items-center">
                <div className="w-14">
                  <TarotCardImage
                    card={cards[4].card}
                    isReversed={cards[4].isReversed}
                    showReversedBadge={false}
                    onClick={() => setZoomedCard(cards[4])}
                  />
                </div>
                <span className="text-[9px] mt-0.5 text-center">5. Hedef</span>
              </div>
              {/* Center (1 + 2) */}
              <div className="col-start-2 row-start-2 flex flex-col items-center">
                <div className="flex gap-1">
                  <div className="w-11">
                    <TarotCardImage
                      card={cards[0].card}
                      isReversed={cards[0].isReversed}
                      showReversedBadge={false}
                      onClick={() => setZoomedCard(cards[0])}
                    />
                  </div>
                  <div className="w-11">
                    <TarotCardImage
                      card={cards[1].card}
                      isReversed={cards[1].isReversed}
                      showReversedBadge={false}
                      onClick={() => setZoomedCard(cards[1])}
                    />
                  </div>
                </div>
                <span className="text-[9px] mt-0.5 text-center">1-2. Merkez</span>
              </div>
              {/* Bottom (3) */}
              <div className="col-start-2 row-start-3 flex flex-col items-center">
                <div className="w-14">
                  <TarotCardImage
                    card={cards[2].card}
                    isReversed={cards[2].isReversed}
                    showReversedBadge={false}
                    onClick={() => setZoomedCard(cards[2])}
                  />
                </div>
                <span className="text-[9px] mt-0.5 text-center">3. Temel</span>
              </div>
              {/* Right (6) */}
              <div className="col-start-3 row-start-2 flex flex-col items-center">
                <div className="w-14">
                  <TarotCardImage
                    card={cards[5].card}
                    isReversed={cards[5].isReversed}
                    showReversedBadge={false}
                    onClick={() => setZoomedCard(cards[5])}
                  />
                </div>
                <span className="text-[9px] mt-0.5 text-center">6. Yakın Gelecek</span>
              </div>
              {/* Staff 10..7 */}
              <div className="col-start-4 row-start-1 row-span-3 flex flex-col gap-1.5 items-center">
                {[9, 8, 7, 6].map((idx) => (
                  <div key={idx} className="w-12 flex flex-col items-center">
                    <TarotCardImage
                      card={cards[idx].card}
                      isReversed={cards[idx].isReversed}
                      showReversedBadge={false}
                      onClick={() => setZoomedCard(cards[idx])}
                    />
                    <span className="text-[8px] truncate max-w-full">
                      {idx + 1}. {cards[idx].positionName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            className={
              cards.length === 1
                ? "flex justify-center"
                : cards.length <= 3
                ? "grid grid-cols-3 gap-2.5"
                : "flex gap-3 overflow-x-auto pb-2 snap-x"
            }
          >
            {cards.map((item, idx) => (
              <motion.div
                key={`${item.card.id}-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className={`flex flex-col items-center text-center gap-1.5 ${
                  cards.length === 1
                    ? "w-36"
                    : cards.length <= 3
                    ? "w-full"
                    : "w-24 shrink-0 snap-start"
                }`}
              >
                <TarotCardImage
                  card={item.card}
                  isReversed={item.isReversed}
                  onClick={() => {
                    triggerTapFeedback(soundAndHaptics);
                    setZoomedCard(item);
                  }}
                  className="w-full"
                />
                <div className="space-y-0.5">
                  <div
                    className="text-[10px] font-medium"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    {item.positionName}
                  </div>
                  <div className="text-xs font-semibold leading-tight">
                    {item.card.nameTr}
                    {item.isReversed ? " - Ters" : ""}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Loading State */}
        {loadingInitial && (
          <div className="celestial-surface rounded-2xl p-6 text-center space-y-3">
            <RefreshCw
              className="w-7 h-7 animate-spin mx-auto"
              style={{ color: "var(--accent-gold)" }}
            />
            <div className="space-y-1">
              <p className="text-sm font-semibold font-serif-celestial">
                Kartların Hikayesi Okunuyor...
              </p>
              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Semboller, ters/düz yönler ve pozisyonlar birleştiriliyor.
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {initialError && !loadingInitial && (
          <div className="rounded-2xl p-4 border border-rose-500/40 bg-rose-500/10 space-y-3 text-center">
            <p className="text-xs text-rose-300 leading-relaxed">{initialError}</p>
            <button
              type="button"
              onClick={runInitialInterpret}
              className="px-4 py-2 rounded-xl gold-pill-btn text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Tekrar Dene
            </button>
          </div>
        )}

        {/* Reading Output */}
        {reading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Core Message */}
            <section className="celestial-surface rounded-2xl p-4 space-y-2">
              <h2 className="text-lg font-semibold font-serif-celestial gold-gradient-text">
                {reading.title || "Temel Mesaj"}
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-primary)" }}
              >
                {reading.coreMessage}
              </p>
            </section>

            {/* Card-by-Card Insights */}
            <section className="space-y-2.5">
              <h3
                className="text-xs font-semibold uppercase tracking-wider px-1"
                style={{ color: "var(--accent-gold)" }}
              >
                Kartların Rehberliği
              </h3>
              {reading.cardInsights?.map((insight, idx) => (
                <div
                  key={idx}
                  className="celestial-surface rounded-2xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      {insight.positionName}
                    </span>
                    <span
                      className="text-[11px] px-2 py-0.5 rounded-full celestial-elevated"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {insight.cardName}
                      {insight.isReversed ? " • Ters" : " • Düz"}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {insight.interpretation}
                  </p>
                </div>
              ))}
            </section>

            {/* Inner Guidance */}
            <section className="celestial-surface rounded-2xl p-4 space-y-2">
              <h3 className="text-base font-semibold font-serif-celestial gold-gradient-text">
                İçsel Rehberlik
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-primary)" }}
              >
                {reading.innerGuidance}
              </p>
            </section>

            {/* Follow-up Conversation History */}
            {chatMessages.length > 0 && (
              <section className="space-y-2.5 pt-1">
                <h3
                  className="text-xs font-semibold uppercase tracking-wider px-1 flex items-center gap-1.5"
                  style={{ color: "var(--accent-gold)" }}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Devam Sohbeti
                </h3>
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl p-3.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "ml-8 celestial-elevated"
                        : "mr-4 celestial-surface"
                    }`}
                  >
                    <div
                      className="text-[10px] font-semibold mb-1"
                      style={{
                        color:
                          msg.role === "user"
                            ? "var(--text-secondary)"
                            : "var(--accent-gold)",
                      }}
                    >
                      {msg.role === "user" ? "Sen" : "Ay & Güneş Rehberi"}
                    </div>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                ))}
              </section>
            )}

            {sendingFollowUp && (
              <div className="celestial-surface rounded-2xl p-3.5 mr-4 text-xs flex items-center gap-2">
                <RefreshCw
                  className="w-4 h-4 animate-spin"
                  style={{ color: "var(--accent-gold)" }}
                />
                <span>Kartların bağlamına göre yanıt hazırlanıyor...</span>
              </div>
            )}

            {followUpError && (
              <p className="text-xs text-rose-400 px-1">{followUpError}</p>
            )}

            {/* Quick Suggestion Chips */}
            {suggestedFollowUps.length > 0 && !sendingFollowUp && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestedFollowUps.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendFollowUp(chip)}
                    className="px-3 py-1.5 rounded-full celestial-surface text-xs text-left hover:opacity-90 active:scale-[0.98] transition-transform cursor-pointer"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            <div ref={chatEndRef} />
          </motion.div>
        )}
      </div>

      {/* Fixed Bottom Follow-up Input Bar */}
      {reading && (
        <div
          className="fixed bottom-0 inset-x-0 z-30 border-t celestial-glass pb-safe"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendFollowUp();
            }}
            className="max-w-md mx-auto px-4 pt-2.5 flex items-center gap-2"
          >
            <input
              type="text"
              value={followUpInput}
              onChange={(e) => setFollowUpInput(e.target.value)}
              placeholder="Daha fazla sor... (ör. Bu kartı biraz daha aç)"
              className="flex-1 px-4 py-2.5 rounded-full text-sm outline-none border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            />
            <button
              type="submit"
              disabled={!followUpInput.trim() || sendingFollowUp}
              aria-label="Devam sorusu gönder"
              className="w-10 h-10 rounded-full gold-pill-btn flex items-center justify-center shrink-0 disabled:opacity-45 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Card Zoom & Keyword Modal */}
      <AnimatePresence>
        {zoomedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/75 backdrop-blur-sm"
            onClick={() => setZoomedCard(null)}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs celestial-surface rounded-3xl p-5 space-y-4 text-center"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-semibold"
                  style={{ color: "var(--accent-gold)" }}
                >
                  {zoomedCard.positionName}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomedCard(null)}
                  className="p-1 rounded-full celestial-elevated cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="w-44 mx-auto">
                <TarotCardImage
                  card={zoomedCard.card}
                  isReversed={zoomedCard.isReversed}
                />
              </div>

              <div className="space-y-1.5">
                {zoomedCard.card.categoryLabel && (
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-medium border"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--accent-gold)",
                    }}
                  >
                    {zoomedCard.card.categoryLabel}
                  </span>
                )}
                <h4 className="text-lg font-semibold font-serif-celestial">
                  {zoomedCard.card.numeral} • {zoomedCard.card.nameTr}
                  {zoomedCard.isReversed ? " (Ters)" : ""}
                </h4>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {(zoomedCard.isReversed
                    ? zoomedCard.card.keywordsReversed
                    : zoomedCard.card.keywordsUpright
                  ).join(" • ")}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
