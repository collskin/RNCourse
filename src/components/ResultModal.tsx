import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { colors, fonts, radius, space } from "@/constants/theme";

type Props = {
  visible: boolean;
  score: number;
  moves: number;
  seconds: number;
  bestCombo: number;
  isNewBest: boolean;
  onPlayAgain: () => void;
  onChangeMode: () => void;
};

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue]}>{value}</Text>
    </View>
  );
}

const ResultModal = ({visible, score, moves, seconds,bestCombo, isNewBest, onChangeMode, onPlayAgain}:Props) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
        <View style={styles.backdrop}>
            <View style={styles.sheet}>
            {isNewBest && <Text style={styles.ribbon}>NEW RECORD</Text>}
                <Text style={styles.title}>Table cleared</Text>
                <Text style={styles.score}>{score}</Text>

                <View style={styles.divider}/>
                <Row label="MOVES" value={String(moves)}/>
                <Row label="TIME" value={`${seconds}s`}/>
                <Row label="LONGEST STREAK" value={`x${bestCombo}`}/>

                <Pressable style={styles.primary} onPress={onPlayAgain}>
                    <Text style={styles.primaryText}>DEAL AGAIN</Text>
                </Pressable>

                 <Pressable style={styles.secondary} onPress={onChangeMode}>
                    <Text style={styles.secondaryText}>CHANGE DIFFICULTY</Text>
                </Pressable>


            </View>
        </View>
    </Modal>
  );
};

export default ResultModal;

const styles = StyleSheet.create({

    ribbon:{
        fontFamily: fonts.mono,
        fontSize:9,
        letterSpacing:2,
        color: colors.bone,
        backgroundColor: colors.signal,
        paddingHorizontal: space.sm,
        paddingVertical:3,
        borderRadius: radius.sm,
        marginBottom: space.md
    },
    backdrop:{
        flex:1,
        backgroundColor: 'rgba(14,14,12,0.62)',
        alignItems:'center',
        justifyContent:'center',
        padding:space.lg
    },
    sheet:{
        width:'100%',
        maxWidth: 360,
        backgroundColor: colors.bone,
        borderRadius: radius.lg,
        borderWidth:1,
        borderColor: colors.hairlineStrong,
        padding: space.lg,
        alignItems:'center'
    },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "stretch",
    paddingVertical: 5,
  },
  rowLabel: {
    fontFamily: fonts.monoMedium,
    fontSize: 12,
    color: colors.mute2,
  },
  rowValue: {
    fontFamily: fonts.monoMedium,
    fontSize: 10,
    letterSpacing: 1.4,
    color: colors.mute2,
  },
  title:{
    fontFamily: fonts.serif,
    fontSize:26,
    color: colors.ink
  },
  score:{
    fontSize: 52,
    fontFamily: fonts.monoMedium,
    color: colors.signal,
    marginTop:space.xs,
  },
  primary:{
    alignSelf:'stretch',
    backgroundColor: colors.ink,
    borderRadius: radius.md,
    paddingVertical:14,
    alignItems: 'center', 
    marginTop: space.lg,
  },
  primaryText:{
    fontFamily: fonts.monoMedium,
    fontSize:11,
    letterSpacing:1.8,
    color: colors.bone
  },
  secondary:{paddingVertical: space.md},
   secondaryText:{
    fontFamily: fonts.mono,
    fontSize:10,
    letterSpacing:1.4,
    color: colors.mute2
  },
  divider:{
    height:1,
    alignSelf:'stretch',
    backgroundColor: colors.hairline,
    marginVertical: space.md,
  }
});
