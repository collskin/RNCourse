import { LEVELS, Mode, pairsIn } from "@/constants/levels";
import { buildDeck, CardModel } from "@/utils/deck";
import { useEffect, useRef, useState } from "react";

const POINTS_PER_MATCH = 1000;
const COMBO_BONUS = 25;
const MISS_PENALTY = 10;
const TIME_BONUS_PER_SECONDS = 5;

export type GameStatus = "preview" | "playing" | "won";

export function useMemoryGame(mode: Mode) {
  const level = LEVELS[mode];
  const pairCount = pairsIn(level);

  const [cards, setCards] = useState<CardModel[]>(() => buildDeck(pairCount));
  const [status, setStatus] = useState<GameStatus>("preview");
  const [selected, setSelected] = useState<string[]>([]);
  const [locked, setLocked] = useState(true);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [round, setRound] = useState(0);

  const timer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    setLocked(true);
    const id = setTimeout(() => {
      setCards((prev) => prev.map((c) => ({ ...c, isFlipped: false })));
      setStatus("playing");
      setLocked(false);
    }, level.previewMs);

    return () => clearTimeout(id);
  }, [level.previewMs, round]);

  useEffect(() => {
    if (status !== "playing") return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (selected.length !== 2) return;

    setLocked(true);
    setMoves((m) => m + 1);

    const [firstId, secondId] = selected;
    const first = cards.find((c) => c.id === firstId);
    const second = cards.find((c) => c.id === secondId);

    if (!first || !second) return;

    if (first.pairId === second.pairId) {
      const gained = POINTS_PER_MATCH + combo * COMBO_BONUS;

      timer.current = setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.pairId === first.pairId ? { ...c, isMatched: true } : c,
          ),
        );
        setScore((s) => s + gained);
        setCombo((c) => {
          const next = c + 1;
          setBestCombo((b) => Math.max(b, next));
          return next;
        });
        setSelected([]);
        setLocked(false);
      }, 350);
    } else {
      timer.current = setTimeout(() => {
        setCards((prev) =>
          prev.map((c) =>
            c.id === firstId || c.id === secondId
              ? { ...c, isFlipped: false }
              : c,
          ),
        );
        setScore((s) => Math.max(0, s - MISS_PENALTY));
        setCombo(0);
        setSelected([]);
        setLocked(false);
      }, level.flipBackMs);
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [selected]);

  useEffect(() => {
    if (status !== "playing") return;
    if (cards.length === 0) return;
    if (!cards.every((c) => c.isMatched)) return;

    const bonus =
      Math.max(0, level.parSeconds - seconds) * TIME_BONUS_PER_SECONDS;
    setScore((s) => s + bonus);
    setStatus("won");
    setLocked(true);
  }, [cards, status, seconds, level.parSeconds]);

  function flipCard(id: string) {
    if (locked || selected.length >= 2) return;

    const card = cards.find((c) => c.id === id);

    if (!card || card.isFlipped || card.isMatched) return;

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c)),
    );
    setSelected((prev) => [...prev, id]);
  }

  function restart() {
    if (timer.current) clearTimeout(timer.current);
    setCards(buildDeck(pairCount));
    setSelected([]);
    setLocked(true);
    setMoves(0);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setSeconds(0);
    setStatus("preview");
    setRound((r) => r + 1);
  }

  const matchedPairs = cards.filter((c)=> c.isMatched).length / 2;

  return{
    level,
    cards,
    status, 
    locked,
    moves,
    score,
    combo,
    bestCombo,
    seconds,
    matchedPairs,
    pairCount,
    flipCard,
    restart
  };

}
