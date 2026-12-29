import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { BackButton } from '@/components/ui/BackButton';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS, RADIUS, SHADOWS } from '@/constants/theme';
import { useRole, UserRole } from '../hooks/useRole';

export function LoginScreen() {
  const { role: roleParam } = useLocalSearchParams<{ role?: string }>();
  const { setRole } = useRole();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter your PHINMA student email and password.');
      return;
    }
    setErrorMsg(null);
    const resolvedRole: UserRole =
      roleParam === 'client' ? 'client' : 'delivery';
    setRole(resolvedRole);
    router.replace(resolvedRole === 'client' ? '/(tabs)/post' : '/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.topBar}>
        <BackButton />
        <Text style={styles.topBarTitle}>Upang Delivers</Text>
        <View style={styles.topBarSpacer} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.content}
      >
        <View style={styles.formWrap}>
          <View style={styles.headingGroup}>
            <Text style={styles.heading}>Welcome Back, Flames!</Text>
            <Text style={styles.subheading}>
              Log in with your official university email account.
            </Text>
          </View>

          <View style={styles.fields}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>PHINMA STUDENT EMAIL</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="john.upang@phinmaed.com"
                placeholderTextColor={COLORS.placeholder}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>PASSWORD</Text>
              <View style={styles.passwordWrap}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor={COLORS.placeholder}
                  secureTextEntry={!showPassword}
                  style={[styles.input, styles.passwordInput]}
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={styles.eyeBtn}
                >
                  {showPassword ? (
                    <Ionicons
                      name="eye-outline"
                      size={18}
                      color={COLORS.textSubtle}
                    />
                  ) : (
                    <Icon
                      source={require('@assets/icons/eye-off.svg')}
                      width={17.168}
                      height={13.735}
                    />
                  )}
                </Pressable>
              </View>
            </View>

            <View style={styles.optionsRow}>
              <Pressable
                onPress={() => setRememberMe((prev) => !prev)}
                style={styles.rememberRow}
              >
                <View
                  style={[styles.checkbox, rememberMe && styles.checkboxChecked]}
                >
                  {rememberMe && (
                    <Ionicons name="checkmark" size={12} color={COLORS.white} />
                  )}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </Pressable>

              <Pressable onPress={() => {}}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </Pressable>
            </View>

            <Button
              label="Log In"
              onPress={handleLogin}
              style={styles.loginBtn}
              textStyle={styles.loginBtnText}
            />
          </View>

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
        </View>

        <Text style={styles.policyText}>
          By continuing, you agree to our Student Gigs Guidelines and Campus
          Conduct Policy.
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  topBar: {
    backgroundColor: COLORS.primaryDark,
    borderBottomLeftRadius: RADIUS.xl,
    borderBottomRightRadius: RADIUS.xl,
    paddingTop: 48,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topBarTitle: {
    fontFamily: FONTS.alan,
    fontSize: 24,
    lineHeight: 32,
    color: COLORS.white,
  },
  topBarSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 27.5,
    paddingVertical: 20,
    justifyContent: 'space-between',
  },
  formWrap: {
    flex: 1,
    justifyContent: 'center',
    maxWidth: 330,
    width: '100%',
    alignSelf: 'center',
  },
  headingGroup: {
    gap: 6,
    marginBottom: 20.6,
  },
  heading: {
    fontFamily: FONTS.alanMedium,
    fontSize: 30.903,
    lineHeight: 34.336,
    color: COLORS.textAlt,
  },
  subheading: {
    fontFamily: FONTS.arimo,
    fontSize: 15.451,
    lineHeight: 25.108,
    color: COLORS.textSubtle,
  },
  fields: {
    gap: 20.6,
  },
  fieldGroup: {
    gap: 9.442,
    paddingTop: 4.292,
  },
  label: {
    fontFamily: FONTS.arimoBold,
    fontSize: 10.301,
    lineHeight: 13.735,
    letterSpacing: 0.515,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 0.858,
    borderColor: COLORS.borderSubtle,
    borderRadius: 13.735,
    paddingHorizontal: 18.026,
    paddingVertical: 17.168,
    fontFamily: FONTS.arimo,
    fontSize: 13.735,
    color: COLORS.text,
  },
  passwordWrap: {
    position: 'relative',
    justifyContent: 'center',
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeBtn: {
    position: 'absolute',
    right: 17.6,
    padding: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6.867,
  },
  checkbox: {
    width: 17.168,
    height: 17.168,
    borderRadius: 2.146,
    borderWidth: 0.858,
    borderColor: COLORS.checkboxBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  rememberText: {
    fontFamily: FONTS.arimoBold,
    fontSize: 12.018,
    lineHeight: 17.168,
    color: COLORS.textMuted,
  },
  forgotText: {
    fontFamily: FONTS.arimoBold,
    fontSize: 12.018,
    lineHeight: 17.168,
    color: COLORS.primary,
  },
  loginBtn: {
    marginTop: 15,
    paddingVertical: 17.168,
    borderRadius: 13.735,
    boxShadow: SHADOWS.loginCta,
  },
  loginBtnText: {
    fontFamily: FONTS.arimoBold,
    fontSize: 17.168,
    lineHeight: 24.035,
  },
  errorText: {
    fontFamily: FONTS.alanLight,
    fontSize: 10,
    lineHeight: 34.336,
    letterSpacing: 5,
    color: COLORS.red,
    textAlign: 'center',
  },
  policyText: {
    fontFamily: FONTS.arimo,
    fontSize: 8.584,
    lineHeight: 13.949,
    color: COLORS.textFooter,
    textAlign: 'center',
  },
});
