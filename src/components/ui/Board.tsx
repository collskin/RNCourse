import { CardModel } from "@/utils/deck";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Card from "./Card";
import { layout } from "@/constants/theme";

type Props = {
  cards: CardModel[];
  columns: number;
  rows: number;
  disabled: boolean;
  onCardPress: (id: string) => void;
};

const CARD_ASPECT = 1.35;
const BOARD_HEIGHT_SHARE = 0.55;

const Board = ({ cards, columns, rows, disabled, onCardPress }: Props) => {
  const { width: screenW, height: screenH } = useWindowDimensions();
  const gap = rows * columns > 16 ? 6 : 10;

  const inset = layout.gutter(screenW) * 2 + layout.tablePad * 2;
  const usableW = Math.min(screenW, layout.maxContent) - inset;

  const byWidth = (usableW - (gap * (columns - 1))) / columns;
  const byHeight =
    ((screenH * BOARD_HEIGHT_SHARE - (gap * (rows - 1))) / rows) / CARD_ASPECT;

  const cardW = Math.floor(Math.min(byWidth, byHeight));
  const cardH = Math.floor(cardW * CARD_ASPECT);

  const boardWidth = cardW * columns + gap * (columns-1);

  return (
    <View style={[styles.grid, {width:boardWidth, gap}]}>
      {cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          width={cardW}
          height={cardH}
          disabled={disabled}
          onPress={onCardPress}
        />
      ))}
    </View>
  );
};

export default Board;

const styles = StyleSheet.create({
    grid: {
        flexDirection:'row',
        flexWrap:'wrap',
        justifyContent:'center'
    }
});
