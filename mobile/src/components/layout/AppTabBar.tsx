import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS } from '@/constants/theme';
import { useRole, UserRole } from '@/features/auth/hooks/useRole';

interface AppTabBarProps {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
}

interface TabConfigItem {
  routeName: string;
  label: string;
  icon: number;
}

const TAB_CONFIG: Record<UserRole, readonly TabConfigItem[]> = {
  delivery: [
    {
      routeName: 'index',
      label: 'Browse',
      icon: require('@assets/icons/symbols/explore.svg'),
    },
    {
      routeName: 'errands',
      label: 'My Gigs',
      icon: require('@assets/icons/symbols/work.svg'),
    },
    {
      routeName: 'profile',
      label: 'Profile',
      icon: require('@assets/icons/symbols/person.svg'),
    },
  ],
  client: [
    {
      routeName: 'post',
      label: 'Post',
      icon: require('@assets/icons/symbols/add_box.svg'),
    },
    {
      routeName: 'requests',
      label: 'My Requests',
      icon: require('@assets/icons/symbols/receipt_long.svg'),
    },
    {
      routeName: 'profile',
      label: 'Profile',
      icon: require('@assets/icons/symbols/person.svg'),
    },
  ],
};

export function AppTabBar({ state }: AppTabBarProps) {
  const { role } = useRole();
  const insets = useSafeAreaInsets();
  const activeRouteName = state.routes[state.index]?.name;
  const items = TAB_CONFIG[role];

  return (
    <View
      style={[
        styles.bar,
        {
          paddingBottom: Math.max(insets.bottom, 8),
          height: 55 + Math.max(insets.bottom - 8, 0),
        },
      ]}
    >
      {items.map((item) => {
        const isFocused = activeRouteName === item.routeName;
        const color = isFocused ? COLORS.forest : COLORS.textSecondary;

        const onPress = () => {
          if (isFocused) return;
          if (item.routeName === 'index') {
            router.navigate('/(tabs)');
          } else if (item.routeName === 'errands') {
            router.navigate('/(tabs)/errands');
          } else if (item.routeName === 'post') {
            router.navigate('/(tabs)/post');
          } else if (item.routeName === 'requests') {
            router.navigate('/(tabs)/requests');
          } else if (item.routeName === 'profile') {
            router.navigate('/(tabs)/profile');
          }
        };

        return (
          <Pressable
            key={item.routeName}
            onPress={onPress}
            style={styles.item}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
          >
            <Icon source={item.icon} size={20} color={color} />
            <Text style={[styles.label, { color }]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 9,
    paddingHorizontal: 12,
    gap: 4,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    fontFamily: FONTS.alanSemi,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.4,
  },
});
