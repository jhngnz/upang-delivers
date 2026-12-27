import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { COLORS, RADIUS, SPACING } from '@/constants/theme';

type UserRole = 'client' | 'delivery';

const ROLE_OPTIONS: {
  id: UserRole;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  iconColor: string;
}[] = [
  {
    id: 'client',
    title: 'Client',
    description:
      'Post campus errands, request food or printing, and track deliveries in real time.',
    icon: 'bag-handle-outline',
    iconBg: COLORS.mintSoft,
    iconColor: COLORS.mintText,
  },
  {
    id: 'delivery',
    title: 'Delivery',
    description:
      'Browse nearby student requests, accept gigs between classes, and earn extra income.',
    icon: 'walk-outline',
    iconBg: COLORS.surfaceSoft,
    iconColor: COLORS.forest,
  },
];

export function RoleSelectScreen() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('delivery');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={18} color={COLORS.forestDark} />
        </Pressable>

        <Text style={styles.title}>Please select your role</Text>
        <Text style={styles.subtitle}>
          Choose how you want to use Upang Delivers today. You can switch
          between Client and Deliverer anytime in Profile.
        </Text>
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
              <View style={[styles.iconBox, { backgroundColor: role.iconBg }]}>
                <Ionicons name={role.icon} size={22} color={role.iconColor} />
              </View>

              <View style={styles.cardBody}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.cardTitle}>{role.title}</Text>
                  <Ionicons
                    name={isSelected ? 'checkmark-circle' : 'ellipse-outline'}
                    size={22}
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
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
    justifyContent: 'space-between',
  },
  header: {
    gap: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.forestDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.mintSoft,
    lineHeight: 20,
  },
  cards: {
    gap: 16,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardSelected: {
    borderColor: COLORS.primary,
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
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },
  cardDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  footer: {
    width: '100%',
  },
});
