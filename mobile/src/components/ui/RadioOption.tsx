import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from './Icon';
import { COLORS, FONTS } from '@/constants/theme';

interface RadioOptionProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function RadioOption({ label, selected, onPress }: RadioOptionProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        selected ? styles.rowSelected : styles.rowUnselected,
        pressed && styles.pressed,
      ]}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
    >
      {selected ? (
        <Icon source={require('@assets/icons/radio-selected.svg')} size={18} />
      ) : (
        <View style={styles.unselectedCircle} />
      )}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  rowSelected: {
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1.5,
    borderColor: COLORS.danger,
  },
  rowUnselected: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.sheetBorder,
  },
  unselectedCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.white,
    borderWidth: 1.25,
    borderColor: COLORS.radioBorder,
  },
  label: {
    flex: 1,
    fontFamily: FONTS.wixMedium,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.sheetText,
  },
  pressed: {
    opacity: 0.9,
  },
});
