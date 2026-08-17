import type { ComponentProps } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { pairColors } from "@/constants/theme";

type IconName = ComponentProps<typeof FontAwesome>["name"];

export type CardModel = {
  id: string;
  pairId: number;
  icon: IconName;
  color: string;
  isFlipped: boolean;
  isMatched: boolean;
};

const ICON_POOL: IconName[] = [
  "anchor",
  "bell",
  "bolt",
  "bug",
  "car",
  "cube",
  "diamond",
  "fire",
  "heart",
  "star",
  "music",
  "gift",
  "moon-o",
  "paw",
  "rocket",
  "leaf",
  "umbrella",
  "key",
];

function shuffle<T>(input: T[]): T[] {
  const items = [...input];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function buildDeck(pairCount:number):CardModel[]{
    const icons = shuffle(ICON_POOL).slice(0, pairCount);

    const cards: CardModel[]=[];

    icons.forEach((icon,pairId)=>{
        const color = pairColors[pairId % pairColors.length];

        for (const half of ['a', 'b'] as const){
            cards.push({
                id: `${pairId}-${half}`,
                pairId,
                icon,
                color,
                isFlipped:true,
                isMatched: false,
            })
        }
    })


    return shuffle(cards);

}
