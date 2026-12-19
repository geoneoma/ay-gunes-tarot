"use client";

import React, { createContext, useContext, useState } from "react";
import { DeckType, TarotCard } from "@/data/tarot-deck";

export interface DrawnCardItem {
  card: TarotCard;
  isReversed: boolean;
  positionName: string;
  positionDescription?: string;
}

export interface CardInsight {
  positionName: string;
  cardName: string;
  isReversed: boolean;
  interpretation: string;
}

export interface InterpretationResult {
  title: string;
  coreMessage: string;
  cardInsights: CardInsight[];
  innerGuidance: string;
  suggestedFollowUps: string[];
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export type ReadingSource = "digital" | "auto" | "photo" | "daily";

interface ReadingContextValue {
  activeDeck: DeckType;
  setActiveDeck: (deck: DeckType) => void;
  deckType: DeckType;
  spreadId: string;
  question: string;
  source: ReadingSource;
  cards: DrawnCardItem[];
  photoPreviewUrl: string | null;
  reading: InterpretationResult | null;
  chatMessages: ChatMessage[];
  suggestedFollowUps: string[];
  setQuestion: (q: string) => void;
  startNewReading: (params: {
    deckType?: DeckType;
    spreadId: string;
    question?: string;
    source: ReadingSource;
    cards: DrawnCardItem[];
    photoPreviewUrl?: string | null;
  }) => void;
  setReadingResult: (result: InterpretationResult) => void;
  appendChatMessage: (msg: ChatMessage) => void;
  setSuggestedFollowUps: (items: string[]) => void;
  resetReading: () => void;
}

const ReadingContext = createContext<ReadingContextValue | null>(null);

export function ReadingProvider({ children }: { children: React.ReactNode }) {
  const [activeDeck, setActiveDeck] = useState<DeckType>("tarot");
  const [deckType, setDeckType] = useState<DeckType>("tarot");
  const [spreadId, setSpreadId] = useState<string>("uc-kart");
  const [question, setQuestion] = useState<string>("");
  const [source, setSource] = useState<ReadingSource>("digital");
  const [cards, setCards] = useState<DrawnCardItem[]>([]);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [reading, setReading] = useState<InterpretationResult | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [suggestedFollowUps, setSuggestedFollowUps] = useState<string[]>([]);

  const startNewReading: ReadingContextValue["startNewReading"] = (params) => {
    const resolvedDeck =
      params.deckType ??
      (params.cards[0]?.card.id.startsWith("katina-") ? "katina" : activeDeck);
    setDeckType(resolvedDeck);
    setSpreadId(params.spreadId);
    if (params.question !== undefined) {
      setQuestion(params.question);
    }
    setSource(params.source);
    setCards(params.cards);
    setPhotoPreviewUrl(params.photoPreviewUrl ?? null);
    setReading(null);
    setChatMessages([]);
    setSuggestedFollowUps([]);
  };

  const setReadingResult = (result: InterpretationResult) => {
    setReading(result);
    setSuggestedFollowUps(result.suggestedFollowUps ?? []);
  };

  const appendChatMessage = (msg: ChatMessage) => {
    setChatMessages((prev) => [...prev, msg]);
  };

  const resetReading = () => {
    setCards([]);
    setPhotoPreviewUrl(null);
    setReading(null);
    setChatMessages([]);
    setSuggestedFollowUps([]);
  };

  return (
    <ReadingContext.Provider
      value={{
        activeDeck,
        setActiveDeck,
        deckType,
        spreadId,
        question,
        source,
        cards,
        photoPreviewUrl,
        reading,
        chatMessages,
        suggestedFollowUps,
        setQuestion,
        startNewReading,
        setReadingResult,
        appendChatMessage,
        setSuggestedFollowUps,
        resetReading,
      }}
    >
      {children}
    </ReadingContext.Provider>
  );
}

export function useReading() {
  const ctx = useContext(ReadingContext);
  if (!ctx) {
    throw new Error("useReading must be used inside ReadingProvider");
  }
  return ctx;
}
