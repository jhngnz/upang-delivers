import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Image } from 'expo-image';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS, SHADOWS } from '@/constants/theme';

const DESIGN_WIDTH = 402;
const DESIGN_HEIGHT = 874;

export function LandingScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const scale = Math.min(
    Math.max(Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT), 0.72),
    1.15
  );

  const heroHeight = Math.min(
    Math.round(height * 0.56),
    Math.round(488 * scale + insets.top * 0.4)
  );
  const logoTileSize = Math.round(72 * scale);
  const mascotSize = Math.min(
    Math.round(249 * scale),
    Math.round(width * 0.56),
    Math.round(heroHeight * 0.5)
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View
        style={[
          styles.hero,
          {
            height: heroHeight,
            borderBottomLeftRadius: Math.round(40 * scale),
            borderBottomRightRadius: Math.round(40 * scale),
            paddingTop: Math.max(insets.top + 12, Math.round(28 * scale)),
            paddingBottom: Math.round(24 * scale),
            paddingHorizontal: Math.round(24 * scale),
          },
        ]}
      >
        <View style={[styles.heroInner, { gap: Math.max(3, Math.round(5 * scale)) }]}>
          <View
            style={[
              styles.logoBadge,
              {
                width: logoTileSize,
                height: logoTileSize,
                borderRadius: Math.round(18 * scale),
              },
            ]}
          >
            <Icon
              source={require('@assets/icons/logo-box.svg')}
              width={59.5 * scale}
              height={47.6 * scale}
            />
          </View>

          <Text
            adjustsFontSizeToFit
            numberOfLines={1}
            style={[
              styles.brandTitle,
              {
                fontSize: Math.round(48 * scale),
                lineHeight: Math.round(62 * scale),
                letterSpacing: -3 * scale,
              },
            ]}
          >
            Upang Delivers
          </Text>

          <Text
            style={[
              styles.brandSubtitle,
              {
                fontSize: Math.round(16 * scale),
                lineHeight: Math.round(24 * scale),
                letterSpacing: 4 * scale,
              },
            ]}
          >
            CAMPUS MICRO-GIGS
          </Text>

          <View
            style={[
              styles.illustrationWrap,
              {
                width: mascotSize,
                height: mascotSize,
                borderRadius: Math.round(mascotSize * 0.2),
                marginTop: Math.round(6 * scale),
              },
            ]}
          >
            <Image
              source={require('@assets/images/mascot.png')}
              style={styles.illustration}
              contentFit="cover"
            />
          </View>
        </View>
      </View>

      <View
        style={[
          styles.body,
          {
            paddingHorizontal: Math.round(32 * scale),
            paddingTop: Math.round(28 * scale),
            paddingBottom: Math.max(14, Math.round(17 * scale)),
          },
        ]}
      >
        <View style={[styles.copyBlock, { gap: Math.round(10 * scale) }]}>
          <Text
            style={[
              styles.headline,
              {
                fontSize: Math.round(24 * scale),
                lineHeight: Math.round(33.5 * scale),
              },
            ]}
          >
            {'Need someone to \nhelp you?'}
          </Text>
          <Text
            style={[
              styles.description,
              {
                fontSize: Math.round(15 * scale),
                lineHeight: Math.round(23.5 * scale),
              },
            ]}
          >
            {'Join the exclusive micro-gig community for\nPHINMA University of Pangasinan students.'}
          </Text>
        </View>

        <View style={[styles.ctaWrap, { maxWidth: Math.round(281 * scale) }]}>
          <Button
            label="Get Started"
            onPress={() => router.push('/(auth)/role-select')}
            style={[
              styles.ctaButton,
              {
                borderRadius: 11.7 * scale,
                paddingVertical: 14.625 * scale,
              },
            ]}
            textStyle={[
              styles.ctaText,
              {
                fontSize: 14.625 * scale,
                lineHeight: 20.475 * scale,
              },
            ]}
          />
        </View>

        <Text
          style={[
            styles.footerNote,
            {
              fontSize: Math.max(10, 10.238 * scale),
              lineHeight: Math.round(14.625 * scale),
            },
          ]}
        >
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
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroInner: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  logoBadge: {
    backgroundColor: COLORS.overlayWhite,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontFamily: FONTS.alan,
    color: COLORS.white,
    textAlign: 'center',
  },
  brandSubtitle: {
    fontFamily: FONTS.dot42,
    color: COLORS.white,
    opacity: 0.8,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  illustrationWrap: {
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  copyBlock: {
    width: '100%',
    maxWidth: 322,
    alignItems: 'center',
  },
  headline: {
    fontFamily: FONTS.alan,
    color: COLORS.textAlt,
    textAlign: 'center',
  },
  description: {
    fontFamily: FONTS.alan,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  ctaWrap: {
    width: '100%',
  },
  ctaButton: {
    boxShadow: SHADOWS.cta,
  },
  ctaText: {
    fontFamily: FONTS.arimoBold,
  },
  footerNote: {
    fontFamily: FONTS.arimoItalic,
    color: COLORS.textSubtle,
    textAlign: 'center',
  },
});
