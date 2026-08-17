import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import React, { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { colors, fonts, layout, radius, space } from "@/constants/theme";
import { LEVELS, Mode, pairsIn } from "@/constants/levels";
import { buildDeck } from "@/utils/deck";
import Board from "@/components/ui/Board";
import { useMemoryGame } from "@/hooks/usememoryGame";
import { SafeAreaView } from "react-native-safe-area-context";
import ScoreBar from "@/components/ui/ScoreBar";
import ResultModal from "@/components/ResultModal";

const GameScreen = () => {
  const params = useLocalSearchParams<{ mode?: string }>();
  const mode = (params.mode ?? "easy") as Mode;
  const game = useMemoryGame(mode);
  const { width } = useWindowDimensions();

  const gutter = layout.gutter(width);

  return (
    <SafeAreaView style={styles.screen} edges={["bottom"]}>
      <View style={[styles.inner, { paddingHorizontal: gutter }]}>
        <View style={styles.header}>
          <Text style={styles.mode}>{game.level.label}</Text>
        </View>

        <ScoreBar
          score={game.score}
          moves={game.moves}
          seconds={game.seconds}
          combo={game.combo}
          matchedPairs={game.matchedPairs}
          pairCount={game.pairCount}
        />
        <View style={styles.boardArea}>
          <View style={styles.table}>
            <Board
              cards={game.cards}
              columns={game.level.columns}
              rows={game.level.rows}
              disabled={game.locked}
              onCardPress={game.flipCard}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.hint}>
            {game.status === "preview" ? "MEMORIES THE TABLE" : "FIND A PAIR"}
          </Text>
          <Pressable onPress={game.restart} hitSlop={12}>
            <Text style={styles.reset}>Reshuffle</Text>
          </Pressable>
        </View>
        <ResultModal
          visible={game.status === "won"}
          score={game.score}
          moves={game.moves}
          seconds={game.seconds}
          isNewBest={false}
          bestCombo={game.bestCombo}
          onPlayAgain={game.restart}
          onChangeMode={() => router.replace("/")}
        />
      </View>
    </SafeAreaView>
  );
};

export default GameScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bone,
  },
  inner: {
    flex: 1,
    width: "100%",
    maxWidth: layout.maxContent,
    alignSelf: "center",
  },
  table: {
    backgroundColor: colors.stone,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.hairline,
    paddingHorizontal: layout.tablePad,
    paddingVertical: space.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    paddingTop: space.sm,
    paddingBottom: space.md,
  },
  mode: {
    fontFamily: fonts.serif,
    fontSize: 22,
    color: colors.ink,
  },
  boardArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: space.md,
    paddingBottom: space.md,
  },
  hint: {
    fontFamily: fonts.mono,
    fontSize: 9,
    letterSpacing: 1.4,
    color: colors.mute2,
  },
  reset: {
    fontFamily: fonts.monoMedium,
    fontSize: 9,
    letterSpacing: 1.6,
    color: colors.signalText,
  },
});
