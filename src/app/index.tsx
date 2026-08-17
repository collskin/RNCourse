import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import React from 'react'
import {SafeAreaView} from 'react-native-safe-area-context'
import { colors, fonts, layout, space } from '@/constants/theme';
import { MODE_ORDER } from '@/constants/levels';
import ModeRow from '@/components/ui/ModeRow';

const Home = () => {
    const {width} = useWindowDimensions();
    const gutter = layout.gutter(width);

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
        <ScrollView contentContainerStyle={[styles.content, {paddingHorizontal:gutter}]}
        showsVerticalScrollIndicator={false}>
            <Text style={styles.eyebrow}>A GAME ABOUT REMEMBERING</Text>
            <Text style={styles.title}>MATCH</Text>
            <Text style={[styles.title, styles.titleAccent]}>THE DECK</Text>
            <Text style={styles.intro}>Every card has a twin. Turn two over.{'\n'}Remember what you saw.</Text>

            <View style={styles.rule}/>
            <Text style={styles.sectionLabel}>PICK A TABEL</Text>

            {MODE_ORDER.map((mode, i)=>(
                <ModeRow key={mode} mode={mode} index={i}/>
            ))}
        </ScrollView>

    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
    screen:{
        flex:1,
        backgroundColor:colors.bone
    },
    content:{
        paddingTop:space.lg,
        paddingBottom: space.xl,
        width:'100%',
        maxWidth: layout.maxContent,
        alignSelf:'center'
    },
    eyebrow:{
        fontFamily: fonts.mono,
        fontSize:10,
        color: colors.signalText,
        marginBottom: space.md,
        letterSpacing: 2.4,
    },
    title:{
        fontFamily: fonts.serif,
        fontSize:44,
        lineHeight: 47,
        letterSpacing:0.5,
        color: colors.ink
    },
    titleAccent:{
        color: colors.signal
    },
    intro:{
        fontFamily: fonts.mono,
        fontSize: 13,
        lineHeight:21,
        color: colors.mute2,
        marginTop: space.md
    },
    rule:{
        height:1,
        backgroundColor: colors.hairline, 
        marginTop:space.xl
    },
    sectionLabel:{
        fontFamily: fonts.mono,
        fontSize:10,
        letterSpacing:2.4,
        color:colors.mute2,
        marginTop:space.md,
        marginBottom: space.md
    }
})