import { Slot, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import {useFonts} from 'expo-font'
import {Fraunces_700Bold, Fraunces_400Regular} from '@expo-google-fonts/fraunces'
import {JetBrainsMono_400Regular, JetBrainsMono_500Medium} from '@expo-google-fonts/jetbrains-mono'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors, fonts } from '@/constants/theme';



export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Fraunces_400Regular,
    Fraunces_700Bold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium
  })

  if(!fontsLoaded)return null

  return (
    <SafeAreaProvider>
      <StatusBar style='dark'/>
        <Stack
        screenOptions={{
          headerStyle: {backgroundColor: colors.bone},
          headerTintColor: colors.ink,
          headerTitleStyle:{
            fontFamily: fonts.mono,
            fontSize:11,
            fontWeight:'500'
          },
          headerShadowVisible:false,
          contentStyle:{backgroundColor: colors.bone}
        }
      }
        >
          <Stack.Screen name='index' options={{headerShown:false}}/>
          <Stack.Screen name='game' options={{title:'TABLE'}}/>
        </Stack>
    </SafeAreaProvider>
  )

  
}
