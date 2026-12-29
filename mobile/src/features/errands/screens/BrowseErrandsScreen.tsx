import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { AppHeader } from '@/components/layout/AppHeader';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import {
  ERRAND_CATEGORIES,
  ErrandCategoryId,
} from '@/constants/errandCategories';
import { COLORS, FONTS, RADIUS } from '@/constants/theme';
import { ErrandCard } from '../components/ErrandCard';
import { MOCK_BROWSE_ERRANDS } from '../mockData';

export function BrowseErrandsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ErrandCategoryId>('all');

  const filteredErrands = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MOCK_BROWSE_ERRANDS.filter((item) => {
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
          <Icon source={require('@assets/icons/search.svg')} size={16} />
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
          {ERRAND_CATEGORIES.map((category) => (
            <Chip
              key={category.id}
              label={category.label}
              active={selectedCategory === category.id}
              onPress={() => setSelectedCategory(category.id)}
            />
          ))}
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
    paddingHorizontal: 21,
    paddingTop: 10,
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
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontFamily: FONTS.radio,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  chipsRow: {
    gap: 4,
    alignItems: 'center',
    minHeight: 38,
  },
  listContent: {
    paddingHorizontal: 21,
    paddingTop: 10,
    paddingBottom: 20,
    gap: 10,
  },
});
