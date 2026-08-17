import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { CardModel } from "@/utils/deck";
import { FontAwesome } from "@expo/vector-icons";
import { colors, radius } from "@/constants/theme";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type Props = {
  card: CardModel;
  width: number;
  height: number;
  disabled: boolean;
  onPress: (id: string) => void;
};

const FLIP_MS = 320;

const Card = ({ card, width, height, disabled, onPress }: Props) => {
  const faceUp = card.isFlipped || card.isMatched;

  const progress = useSharedValue(faceUp ? 1 : 0);
  const matched = useSharedValue(card.isMatched ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(faceUp ? 1 : 0, { duration: FLIP_MS });
  }, [faceUp, progress]);

  useEffect(() => {
    matched.value = withTiming(card.isMatched ? 1 : 0, { duration: 260 });
  }, [card.isMatched, matched]);

  const containerStyle = useAnimatedStyle(()=>({
    transform:[
      {
        scale: interpolate(progress.value, [0, 0.5, 1], [1, 1.06 , 1]),
      }
    ],
    opacity: interpolate(matched.value, [0,1], [1, 0.28]),
  }));

  const backStyle = useAnimatedStyle(()=>({
    transform:[
      {perspective: 900},
      {rotateY: `${interpolate(progress.value, [0, 1], [0, 180])}deg`}
    ],
    opacity: progress.value < 0.5 ? 1 : 0,
  }));

    const faceStyle = useAnimatedStyle(()=>({
    transform:[
      {perspective: 900},
      {rotateY: `${interpolate(progress.value, [0, 1], [180, 360])}deg`}
    ],
    opacity: progress.value < 0.5 ? 0 : 1,
  }));

  return (
    <Pressable
      onPress={() => onPress(card.id)}
      disabled={disabled || faceUp}
      accessibilityRole="button"
      accessibilityLabel={faceUp ? `Showing ${card.icon}` : "Face down card"}
    >

      <Animated.View style={[{width,height}, containerStyle]}>

        <Animated.View style={[styles.layer, styles.back, backStyle]}>
          <View style={styles.backFrame}>
            <View style={styles.diamond}/>
          </View>
        </Animated.View>

        <Animated.View style={[styles.layer, styles.face, faceStyle]}>
          <FontAwesome
          name={card.icon}
          size={Math.round(width * 0.44)}
          color={card.color}
          />
        </Animated.View>


      </Animated.View>
  
    </Pressable>
  );
};

export default Card;

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  back: {
    backgroundColor: colors.ink,
  },
  backFrame: {
    width: "68%",
    height: "68%",
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.ink3,
    alignItems: "center",
    justifyContent: "center",
  },
  diamond: {
    width: "38%",
    aspectRatio: 1,
    borderWidth: 1.5,
    borderColor: colors.signal,
    transform: [{ rotate: "45deg" }],
  },
  face: {
    backgroundColor: colors.bone,
    borderWidth: 1,
    borderColor: colors.hairline,
  },
});
