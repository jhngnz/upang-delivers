import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { RadioOption } from '@/components/ui/RadioOption';
import { COLORS, FONTS } from '@/constants/theme';

interface CancelRequestSheetProps {
  visible: boolean;
  onClose: () => void;
  errandSummary?: string;
  onConfirm?: (payload: { reason: string; note: string }) => void;
}

const CANCEL_OPTIONS = [
  'Changed my mind',
  'Taking too long to find runner',
  'Other Reason',
] as const;

export function CancelRequestSheet({
  visible,
  onClose,
  errandSummary = 'Buy 2 Siomai from Student Plaza • Dec 28, 2:00 PM',
  onConfirm,
}: CancelRequestSheetProps) {
  const [selectedReason, setSelectedReason] = useState<string>(
    CANCEL_OPTIONS[0]
  );
  const [note, setNote] = useState('');

  const handleConfirm = () => {
    onConfirm?.({ reason: selectedReason, note: note.trim() });
    setNote('');
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Cancel Request">
      <View style={styles.summaryStrip}>
        <Text style={styles.summaryText}>{errandSummary}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why are you cancelling?</Text>
        <View style={styles.optionsList}>
          {CANCEL_OPTIONS.map((option) => (
            <RadioOption
              key={option}
              label={option}
              selected={selectedReason === option}
              onPress={() => setSelectedReason(option)}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Short Note (Optional)</Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Add a brief reason for cancelling"
          placeholderTextColor={COLORS.grey}
          style={styles.noteInput}
        />
      </View>

      <Text style={styles.reliabilityNote}>
        <Text style={styles.reliabilitySymbol}>Θ</Text>{' '}
        <Text style={styles.reliabilityText}>
          Note: Frequent cancellations may affect your account reliability.
        </Text>
      </Text>

      <Button
        label="Cancel Request"
        variant="danger"
        onPress={handleConfirm}
        style={styles.submitBtn}
        textStyle={styles.submitBtnText}
      />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  summaryStrip: {
    backgroundColor: COLORS.noticeBg,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  summaryText: {
    fontFamily: FONTS.wixMedium,
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.noticeText,
  },
  section: {
    gap: 6,
  },
  sectionTitle: {
    fontFamily: FONTS.wixBold,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.sheetText,
  },
  optionsList: {
    gap: 8,
  },
  noteInput: {
    height: 34,
    borderRadius: 7,
    backgroundColor: COLORS.sheetInputBg,
    borderWidth: 1,
    borderColor: COLORS.sheetBorder,
    paddingHorizontal: 10,
    fontFamily: FONTS.wixMedium,
    fontSize: 12,
    color: COLORS.sheetText,
  },
  reliabilityNote: {
    fontFamily: FONTS.wixMedium,
    fontSize: 12,
    lineHeight: 16,
  },
  reliabilitySymbol: {
    color: COLORS.danger,
  },
  reliabilityText: {
    color: COLORS.textSecondary,
  },
  submitBtn: {
    height: 40,
    borderRadius: 9,
    paddingVertical: 0,
  },
  submitBtnText: {
    fontFamily: FONTS.radioSemi,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.25,
  },
});
