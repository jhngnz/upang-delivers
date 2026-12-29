import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { RadioOption } from '@/components/ui/RadioOption';
import { COLORS, FONTS } from '@/constants/theme';

export type ReportIssueVariant = 'deliverer' | 'client';

interface ReportIssueSheetProps {
  visible: boolean;
  onClose: () => void;
  variant: ReportIssueVariant;
  errandSummary?: string;
  onSubmit?: (payload: { reason: string; details: string }) => void;
}

const OPTIONS_BY_VARIANT: Record<ReportIssueVariant, readonly string[]> = {
  deliverer: [
    'Already bought the item(s)',
    'Client is unreachable',
    'Other issue',
  ],
  client: [
    'Runner cancelled after accepting',
    'Runner is unreachable',
    'Other issue',
  ],
};

const ATTACHMENT_HELPER_BY_VARIANT: Record<ReportIssueVariant, string> = {
  deliverer: 'Recommended if you already paid out-of-pocket',
  client: 'Screenshots of chat or payment if relevant',
};

export function ReportIssueSheet({
  visible,
  onClose,
  variant,
  errandSummary = 'Buy 2 Siomai from Student Plaza • Cancelled Dec 28, 2:00 PM',
  onSubmit,
}: ReportIssueSheetProps) {
  const options = OPTIONS_BY_VARIANT[variant];
  const [selectedReason, setSelectedReason] = useState<string>(options[0]);
  const [details, setDetails] = useState('');

  const handleSubmit = () => {
    onSubmit?.({ reason: selectedReason, details: details.trim() });
    setDetails('');
    onClose();
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Report an Issue">
      <View style={styles.summaryStrip}>
        <Text style={styles.summaryText}>{errandSummary}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What happened?</Text>
        <View style={styles.optionsList}>
          {options.map((option) => (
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
        <Text style={styles.sectionTitle}>Attach proof (Optional)</Text>
        <Text style={styles.helperText}>
          {ATTACHMENT_HELPER_BY_VARIANT[variant]}
        </Text>
        <Pressable
          onPress={() => {}}
          style={({ pressed }) => [
            styles.attachmentBox,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.attachmentLabel}>+ Add Attachment</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional details (Optional)</Text>
        <TextInput
          value={details}
          onChangeText={setDetails}
          placeholder="Briefly explain what happened..."
          placeholderTextColor={COLORS.grey}
          style={styles.detailsInput}
        />
      </View>

      <View style={styles.actions}>
        <Button
          label="Submit Report"
          variant="danger"
          onPress={handleSubmit}
          style={styles.submitBtn}
          textStyle={styles.submitBtnText}
        />
        <Text style={styles.footerNote}>
          An admin will review your report and follow up.
        </Text>
      </View>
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
  helperText: {
    fontFamily: FONTS.wixMedium,
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.grey,
  },
  attachmentBox: {
    height: 42,
    borderRadius: 9,
    backgroundColor: COLORS.attachmentBg,
    borderWidth: 1,
    borderColor: COLORS.attachmentBorder,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentLabel: {
    fontFamily: FONTS.wixMedium,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.sheetText,
  },
  detailsInput: {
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
  actions: {
    gap: 8,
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
  footerNote: {
    fontFamily: FONTS.wixMedium,
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.grey,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
});
