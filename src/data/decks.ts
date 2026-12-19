import { DeckType, TAROT_DECK, TarotCard } from "./tarot-deck";
import { KATINA_DECK } from "./katina-deck";

export type { DeckType };

export const ALL_CARDS: TarotCard[] = [...TAROT_DECK, ...KATINA_DECK];

export function getDeckCards(deck: DeckType): TarotCard[] {
  return deck === "katina" ? KATINA_DECK : TAROT_DECK;
}

export function getAnyCardById(id: string): TarotCard | undefined {
  return ALL_CARDS.find((c) => c.id === id);
}

export function inferDeckFromCardId(cardId?: string): DeckType {
  if (cardId && cardId.startsWith("katina-")) return "katina";
  return "tarot";
}

export function findCardInDeck(
  deck: DeckType,
  query: string
): TarotCard | undefined {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return undefined;

  const pool = getDeckCards(deck);
  return pool.find(
    (c) =>
      c.id.toLowerCase() === normalized ||
      c.nameTr.toLowerCase() === normalized ||
      c.nameEn.toLowerCase() === normalized ||
      (c.aliases?.some((alias) => alias.toLowerCase() === normalized) ?? false)
  );
}

export function drawRandomFromDeck(
  deck: DeckType,
  count: number,
  allowReversed: boolean
): Array<{ card: TarotCard; isReversed: boolean }> {
  const pool = [...getDeckCards(deck)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count).map((card) => ({
    card,
    isReversed: allowReversed ? Math.random() < 0.28 : false,
  }));
}
