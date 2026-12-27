import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppHeader } from '@/components/layout/AppHeader';
import {
  ERRAND_CATEGORIES,
  ErrandCategoryId,
} from '@/constants/errandCategories';
import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import { ErrandCard } from '../components/ErrandCard';
import { ErrandItem } from '../types';

const MOCK_ERRANDS: ErrandItem[] = [
  {
    id: '1',
    title: 'Buy 2 Buko Shakes at the Student Plaza',
    requesterName: 'Alicia Gomez',
    requesterRating: 4.9,
    reward: 75,
    deliverTo: 'PTC Building - Room 302',
    urgency: 'ASAP (within 20 mins)',
    category: 'food',
  },
  {
    id: '2',
    title: 'Print 15 pages Capstone Manuscript (Ring Bind)',
    requesterName: 'Marco Santos',
    requesterRating: 4.8,
    reward: 60,
    deliverTo: 'CITE Building - 2nd Floor',
    urgency: 'Before 2:00 PM',
    category: 'printing',
  },
];

export function BrowseErrandsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ErrandCategoryId>('all');

  const filteredErrands = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MOCK_ERRANDS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.deliverTo.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader title="Browse Errands" />

      <View style={styles.controls}>
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={18}
            color={COLORS.textSecondary}
          />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search by item, location, or building..."
            placeholderTextColor={COLORS.textSecondary}
            style={styles.searchInput}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {ERRAND_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <Pressable
                key={category.id}
                onPress={() => setSelectedCategory(category.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {category.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredErrands}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ErrandCard
            errand={item}
            onViewDetails={(id) => router.push(`/errand/${id}`)}
            onAcceptGig={() => router.push('/(tabs)/errands')}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.mintBg,
  },
  controls: {
    paddingHorizontal: SPACING.md,
    paddingTop: 12,
    gap: 10,
  },
  searchBox: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: 12,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  chipsRow: {
    gap: 6,
    paddingBottom: 4,
  },
  chip: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipActive: {
    backgroundColor: COLORS.forest,
    borderColor: COLORS.forest,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.text,
  },
  chipTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  listContent: {
    padding: SPACING.md,
    gap: 12,
  },
});
