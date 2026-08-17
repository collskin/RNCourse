import { StyleSheet, View } from "react-native";
import { colors } from "@/constants/theme";

type Props = {
  columns: number;
  rows: number;
};

const DOT = 5;
const GAP = 3;

const GridPreview = ({ columns, rows }: Props) => {
  const width = columns * DOT + (columns - 1) * GAP;

  return (
    <View style={styles.box}>
      <View style={[styles.grid, { width, gap: GAP }]}>
        {Array.from({ length: columns * rows }).map((_, i) => (
          <View key={i} />
        ))}
      </View>
    </View>
  );
};

export default GridPreview;

const styles = StyleSheet.create({
  box: {
    width: 44,
    height: 52,
    alignContent: "center",
    justifyContent: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dot: {
    width: DOT,
    height: DOT,
    backgroundColor: colors.hairlineStrong,
    borderRadius: 1,
  },
});
