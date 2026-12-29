import { useFonts } from 'expo-font';
import {
  RadioCanadaBig_400Regular,
  RadioCanadaBig_600SemiBold,
} from '@expo-google-fonts/radio-canada-big';
import {
  WixMadeforDisplay_500Medium,
  WixMadeforDisplay_600SemiBold,
  WixMadeforDisplay_700Bold,
} from '@expo-google-fonts/wix-madefor-display';
import {
  AlanSans_300Light,
  AlanSans_400Regular,
  AlanSans_500Medium,
  AlanSans_600SemiBold,
} from '@expo-google-fonts/alan-sans';
import {
  font42dotSans_400Regular,
  font42dotSans_700Bold,
} from '@expo-google-fonts/42dot-sans';
import { Inter_400Regular, Inter_700Bold } from '@expo-google-fonts/inter';
import { SourceCodePro_600SemiBold } from '@expo-google-fonts/source-code-pro';
import { Cabin_500Medium } from '@expo-google-fonts/cabin';
import {
  Arimo_400Regular,
  Arimo_400Regular_Italic,
  Arimo_700Bold,
} from '@expo-google-fonts/arimo';

export function useAppFonts() {
  return useFonts({
    RadioCanadaBig_400Regular,
    RadioCanadaBig_600SemiBold,
    WixMadeforDisplay_500Medium,
    WixMadeforDisplay_600SemiBold,
    WixMadeforDisplay_700Bold,
    AlanSans_300Light,
    AlanSans_400Regular,
    AlanSans_500Medium,
    AlanSans_600SemiBold,
    font42dotSans_400Regular,
    font42dotSans_700Bold,
    Inter_400Regular,
    Inter_700Bold,
    SourceCodePro_600SemiBold,
    Cabin_500Medium,
    Arimo_400Regular,
    Arimo_700Bold,
    Arimo_400Regular_Italic,
  });
}
