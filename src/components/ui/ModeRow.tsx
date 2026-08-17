import { Level, LEVELS, Mode, pairsIn } from "@/constants/levels";
import { Pressable, StyleSheet, Text, View } from "react-native";
import GridPreview from "./GridPreview";
import { router } from "expo-router";
import { colors, fonts, radius, space } from "@/constants/theme";

type Props = {
  mode: Mode;
  index: number;
};
const ModeRow = ({ mode, index }: Props) => {
  const level = LEVELS[mode];

  return (
    <Pressable
      onPress={() => router.push({ pathname: "/game", params: { mode } })}
      accessibilityRole="button"
      accessibilityLabel={`Play ${level.label}, ${pairsIn(level)} pairs`}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <GridPreview columns={level.columns} rows={level.rows} />
      <View style={styles.body}>
        <View style={styles.top}>
          <Text style={styles.index}>{String(index + 1).padStart(2, "0")}</Text>
          <Text style={styles.title}>{level.label}</Text>
        </View>

        <Text style={styles.meta}>
          {level.columns} x {level.rows} · {pairsIn(level)} PAIRS
        </Text>
      </View>
    </Pressable>
  );
};

export default ModeRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.hairline,
    borderLeftWidth: 3,
    borderLeftColor: colors.ink,
    padding: space.md,
    marginBottom: space.md + 2,
  },
  rowPressed: {
    backgroundColor: colors.signalLow,
    borderLeftColor: colors.signal,
  },
  body: {
    flex: 1,
    marginLeft: space.md,
  },
  top: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  index: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.signal,
    marginRight: space.sm,
  },
  title: {
    fontFamily: fonts.serif,
    fontSize: 20,
    color: colors.ink,
  },
  meta: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 0.8,
    color: colors.mute2,
    marginTop: 3,
  },
});
