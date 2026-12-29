import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image, ImageSource } from 'expo-image';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS, RADIUS } from '@/constants/theme';

interface AppHeaderProps {
  title: string;
  icon?: ImageSource | number;
  avatar?: ImageSource | number;
}

export function AppHeader({
  title,
  icon = require('@assets/icons/runner.svg'),
  avatar = require('@assets/images/avatar-runner.png'),
}: AppHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.left}>
        <View style={styles.iconBox}>
          <Icon source={icon} size={16} />
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.avatarWrap}>
        <Image source={avatar} style={styles.avatar} contentFit="cover" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 65,
    backgroundColor: COLORS.headerSurface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.forest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: FONTS.wixSemi,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.avatarRing,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
});
