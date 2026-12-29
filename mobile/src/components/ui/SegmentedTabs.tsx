import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, RADIUS, SHADOWS } from '@/constants/theme';

export interface SegmentedTabItem<T extends string> {
  id: T;
  label: string;
}

interface SegmentedTabsProps<T extends string> {
  items: readonly SegmentedTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
}

export function SegmentedTabs<T extends string>({
  items,
  activeId,
  onChange,
}: SegmentedTabsProps<T>) {
  return (
    <View style={styles.container}>
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <Pressable
            key={item.id}
            onPress={() => onChange(item.id)}
            style={[styles.tab, isActive && styles.tabActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.forest,
    borderRadius: RADIUS.md,
    padding: 5,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingTop: 9,
    paddingBottom: 7,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.soft,
  },
  label: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.25,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  labelActive: {
    color: COLORS.text,
  },
});
