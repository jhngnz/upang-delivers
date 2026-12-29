import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/layout/AppHeader';
import { COLORS, FONTS } from '@/constants/theme';

export default function PostRoute() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader title="Post an Errand" />
      <View style={styles.body}>
        <Text style={styles.text}>Post an Errand — Phase 5</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.mintBg,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: FONTS.radioSemi,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
});
