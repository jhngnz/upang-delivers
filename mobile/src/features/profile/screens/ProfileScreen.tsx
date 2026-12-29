import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useNavigation } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS, RADIUS } from '@/constants/theme';

export function ProfileScreen() {
  const navigation = useNavigation();
  const [studentId, setStudentId] = useState('03-1234-567890');
  const [email, setEmail] = useState('john.delacruz@phinmaed.com');
  const [phone, setPhone] = useState('0912 345 6789');

  const handleLogout = () => {
    const rootNav = navigation.getParent();
    if (rootNav) {
      rootNav.reset({ index: 0, routes: [{ name: 'index' }] });
    } else {
      router.replace('/(auth)/login');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.banner}>
            <View style={styles.bannerTop}>
              <Text style={styles.bannerTitle}>Account & Role</Text>
              <Pressable
                onPress={handleLogout}
                hitSlop={10}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.logoutText}>Log Out</Text>
              </Pressable>
            </View>

            <View style={styles.identityRow}>
              <View style={styles.avatarOuter}>
                <View style={styles.avatarInner}>
                  <Image
                    source={require('@assets/images/avatar-runner.png')}
                    style={styles.avatar}
                    contentFit="cover"
                  />
                </View>
              </View>
              <Text style={styles.userName}>John Dela Cruz</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.trustCard}>
              <Text style={styles.trustLabel}>TRUST SCORE</Text>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreValue}>5.0</Text>
                <Text style={styles.reviewCount}>(10 reviews)</Text>
              </View>
              <Text style={styles.punctuality}>100% Punctuality</Text>
            </View>

            <View style={styles.verifiedCard}>
              <Icon
                source={require('@assets/icons/symbols/verified_user.svg')}
                size={20}
                color={COLORS.mintText}
              />
              <View>
                <Text style={styles.verifiedTitle}>Student Verified</Text>
                <Text style={styles.verifiedDate}>Verified March 2025</Text>
              </View>
            </View>
          </View>

          <View style={styles.formWrap}>
            <View style={styles.formCard}>
              <Text style={styles.formHeading}>Account Settings</Text>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Student ID</Text>
                <TextInput
                  value={studentId}
                  onChangeText={setStudentId}
                  style={[styles.input, styles.monoInput]}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Email Address</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Phone Number</Text>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  style={styles.input}
                />
              </View>

              <Button
                label="Save Changes"
                variant="forest"
                onPress={() => {}}
                style={styles.saveBtn}
                textStyle={styles.saveBtnText}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.mintBg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  banner: {
    backgroundColor: COLORS.forest,
    minHeight: 145,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 12,
  },
  bannerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerTitle: {
    fontFamily: FONTS.wixBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.15,
    color: COLORS.white,
  },
  logoutText: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.25,
    color: COLORS.mintSoft,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarOuter: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.white,
    overflow: 'hidden',
  },
  avatarInner: {
    flex: 1,
    borderRadius: RADIUS.full,
    borderWidth: 3.2,
    borderColor: COLORS.avatarRing,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  userName: {
    fontFamily: FONTS.wixBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.15,
    color: COLORS.white,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 22,
    marginTop: 16,
  },
  trustCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: 13,
    gap: 4,
  },
  trustLabel: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.4,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  scoreValue: {
    fontFamily: FONTS.wixBold,
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.25,
    color: COLORS.warning,
  },
  reviewCount: {
    fontFamily: FONTS.radio,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    color: COLORS.textSecondary,
  },
  punctuality: {
    fontFamily: FONTS.radio,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    color: COLORS.forest,
  },
  verifiedCard: {
    flex: 1,
    backgroundColor: COLORS.mintSoft,
    borderRadius: RADIUS.lg,
    padding: 12,
    gap: 16,
    justifyContent: 'space-between',
  },
  verifiedTitle: {
    fontFamily: FONTS.radioSemi,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
    color: COLORS.mintText,
  },
  verifiedDate: {
    fontFamily: FONTS.radio,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    color: COLORS.mintText,
  },
  formWrap: {
    paddingHorizontal: 22,
    marginTop: 16,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    padding: 17,
    gap: 12,
  },
  formHeading: {
    fontFamily: FONTS.wixSemi,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
  },
  fieldGroup: {
    gap: 4,
  },
  fieldLabel: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.25,
    color: COLORS.textSecondary,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 13,
    paddingVertical: 9,
    fontFamily: FONTS.radio,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
  },
  monoInput: {
    fontFamily: FONTS.mono,
  },
  saveBtn: {
    paddingVertical: 14,
    borderRadius: RADIUS.md,
  },
  saveBtnText: {
    fontFamily: FONTS.radioSemi,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  pressed: {
    opacity: 0.8,
  },
});
