import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { colors, fonts, radius, space } from "@/constants/theme";

type Props = {
  score: number;
  moves: number;
  seconds: number;
  combo: number;
  matchedPairs: number;
  pairCount: number;
};

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <View style={styles.stat}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, accent && styles.valueAccent]}>{value}</Text>
    </View>
  );
}

const ScoreBar = ({
  score,
  moves,
  seconds,
  combo,
  matchedPairs,
  pairCount,
}: Props) => {
  return (
    <View style={styles.bar}>
      <Stat label="SCORE" value={String(score)} accent />
      <View style={styles.rule} />
      <Stat label="PAIRS" value={`${matchedPairs}/${pairCount}`} />
      <View style={styles.rule} />
      <Stat label="MOVES" value={String(moves)} />
      <View style={styles.rule} />
      <Stat label="TIME" value={formatTime(seconds)} />

      {combo > 1 && (
        <View style={styles.combo}>
          <Text style={styles.comboText}>x{combo}</Text>
        </View>
      )}
    </View>
  );
};

export default ScoreBar;

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.paper,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.hairline,
    paddingVertical: 10,
    paddingHorizontal: space.md,
  },
  rule: {
    width: 1,
    height: 26,
    backgroundColor: colors.hairline,
  },
  stat: { flex: 1, alignItems: "center" },
  label: {
    fontFamily: fonts.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    color: colors.mute2,
    marginBottom: 3,
  },
  value: {
    fontFamily: fonts.monoMedium,
    fontSize: 15,
    color: colors.ink,
  },
  valueAccent: {
    color: colors.signal,
  },
  combo: {
    position: "absolute",
    top: -10,
    right: -6,
    backgroundColor: colors.signal,
    borderRadius: radius.sm,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  comboText: {
    fontFamily: fonts.monoMedium,
    fontSize: 11,
    color: colors.bone,
  },
});
