import React from 'react';
import { StyleSheet, Text, View, ViewStyle, TextStyle } from 'react-native';
import { COLORS, FONTS, RADIUS } from '@/constants/theme';

export type BadgeTone = 'success' | 'neutral' | 'waiting';

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

const TONE_STYLES: Record<BadgeTone, { container: ViewStyle; text: TextStyle }> = {
  success: {
    container: { backgroundColor: COLORS.mintSoft },
    text: { color: COLORS.mintText },
  },
  neutral: {
    container: { backgroundColor: COLORS.neutralBadgeBg },
    text: { color: COLORS.neutralBadgeText },
  },
  waiting: {
    container: { backgroundColor: COLORS.avatarRing },
    text: { color: COLORS.warning },
  },
};

export function Badge({ label, tone = 'success' }: BadgeProps) {
  const theme = TONE_STYLES[tone];

  return (
    <View style={[styles.badge, theme.container]}>
      <Text style={[styles.text, theme.text]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  text: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.4,
  },
});
