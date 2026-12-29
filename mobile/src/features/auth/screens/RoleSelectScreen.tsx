import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '@/components/ui/BackButton';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS, RADIUS, SHADOWS } from '@/constants/theme';
import { UserRole } from '../hooks/useRole';

const ROLE_OPTIONS: {
  id: UserRole;
  title: string;
  description: string;
  icon: number;
  iconBg: string;
  iconColor: string;
}[] = [
  {
    id: 'client',
    title: 'Client',
    description:
      'Post campus errands,\nrequest food or printing, and\ntrack deliveries in real time.',
    icon: require('@assets/icons/symbols/shopping_bag.svg'),
    iconBg: COLORS.mintSoft,
    iconColor: COLORS.mintText,
  },
  {
    id: 'delivery',
    title: 'Delivery',
    description:
      'Browse nearby student\nrequests, accept gigs between\nclasses, and earn extra income.',
    icon: require('@assets/icons/symbols/directions_run.svg'),
    iconBg: COLORS.surfaceSoft,
    iconColor: COLORS.forest,
  },
];

export function RoleSelectScreen() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('delivery');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackButton />
        <View style={styles.headerText}>
          <Text style={styles.title}>Please select your role</Text>
          <Text style={styles.subtitle}>
            Choose how you want to use Upang Delivers today. You can switch
            between Client and Deliverer anytime in Profile.
          </Text>
        </View>
      </View>

      <View style={styles.cards}>
        {ROLE_OPTIONS.map((role) => {
          const isSelected = selectedRole === role.id;
          return (
            <Pressable
              key={role.id}
              onPress={() => setSelectedRole(role.id)}
              style={[styles.card, isSelected && styles.cardSelected]}
            >
              <View style={styles.iconPad}>
                <View style={[styles.iconBox, { backgroundColor: role.iconBg }]}>
                  <Icon source={role.icon} size={20} color={role.iconColor} />
                </View>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.cardTitle}>{role.title}</Text>
                  <Icon
                    source={
                      isSelected
                        ? require('@assets/icons/symbols/check_circle.svg')
                        : require('@assets/icons/symbols/radio_button_unchecked.svg')
                    }
                    size={20}
                    color={isSelected ? COLORS.forest : COLORS.textSecondary}
                  />
                </View>
                <Text style={styles.cardDesc}>{role.description}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Button
          label="Continue →"
          onPress={() =>
            router.push({
              pathname: '/(auth)/login',
              params: { role: selectedRole },
            })
          }
          style={styles.continueBtn}
          textStyle={styles.continueText}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    paddingLeft: 20,
    paddingRight: 30,
    paddingTop: 20,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  header: {
    gap: 16,
    paddingTop: 8,
  },
  headerText: {
    gap: 8,
  },
  title: {
    fontFamily: FONTS.wixBold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.4,
    color: COLORS.white,
  },
  subtitle: {
    fontFamily: FONTS.radio,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.mintSoft,
  },
  cards: {
    gap: 20,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 2,
    borderColor: COLORS.transparent,
    boxShadow: SHADOWS.soft,
  },
  cardSelected: {
    borderColor: COLORS.primary,
  },
  iconPad: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontFamily: FONTS.wixBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.15,
    color: COLORS.text,
  },
  cardDesc: {
    fontFamily: FONTS.radio,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },
  footer: {
    width: '100%',
  },
  continueBtn: {
    borderRadius: 11.7,
    paddingVertical: 14.625,
    boxShadow: SHADOWS.cta,
  },
  continueText: {
    fontFamily: FONTS.cabinMedium,
    fontSize: 14.625,
    lineHeight: 20.475,
  },
});
