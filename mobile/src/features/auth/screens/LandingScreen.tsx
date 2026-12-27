import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { COLORS, RADIUS, SPACING } from '@/constants/theme';

export function LandingScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.hero}>
        <View style={styles.logoBadge}>
          <Ionicons name="cube-outline" size={34} color={COLORS.white} />
        </View>
        <Text style={styles.brandTitle}>Upang Delivers</Text>
        <Text style={styles.brandSubtitle}>CAMPUS MICRO-GIGS</Text>
        <View style={styles.illustrationWrap}>
          <Image
            source={require('@assets/images/mascot.png')}
            style={styles.illustration}
            resizeMode="cover"
          />
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.copyBlock}>
          <Text style={styles.headline}>Need someone to{'\n'}help you?</Text>
          <Text style={styles.description}>
            Join the exclusive micro-gig community for PHINMA University of
            Pangasinan students.
          </Text>
        </View>

        <View style={styles.ctaWrap}>
          <Button
            label="Get Started"
            onPress={() => router.push('/(auth)/role-select')}
          />
        </View>

        <Text style={styles.footerNote}>
          Exclusive for PHINMA University of Pangasinan
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  hero: {
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: RADIUS.hero,
    borderBottomRightRadius: RADIUS.hero,
    paddingTop: 52,
    paddingBottom: 28,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  brandTitle: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: -1.5,
  },
  brandSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.85)',
    letterSpacing: 3.5,
    marginTop: 4,
    marginBottom: 16,
  },
  illustrationWrap: {
    width: 230,
    height: 230,
    borderRadius: 48,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 28,
    paddingBottom: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyBlock: {
    alignItems: 'center',
    gap: 10,
  },
  headline: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.textAlt,
    textAlign: 'center',
    lineHeight: 32,
  },
  description: {
    fontSize: 15,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  ctaWrap: {
    width: '100%',
    paddingHorizontal: 20,
  },
  footerNote: {
    fontSize: 11,
    fontStyle: 'italic',
    color: COLORS.textSubtle,
    textAlign: 'center',
  },
});
