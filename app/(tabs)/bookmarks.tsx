import { NewsCard } from '@/components/NewsCard';
import { Colors } from '@/constants/Colors';
import { getBookmarks, removeBookmark } from '@/services/storage';
import { News } from '@/types';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function BookmarksScreen() {
  const [bookmarks, setBookmarks] = useState<News[]>([]);
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  const loadBookmarks = async () => {
    const savedBookmarks = await getBookmarks();
    setBookmarks(savedBookmarks);
  };

  const handleRemoveBookmark = async (article: News) => {
    await removeBookmark(article.url);
    loadBookmarks();
  };

  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.background, borderColor: theme.border }]}>
        <Text style={[styles.headerDate, { color: theme.textSecondary }]}>{date.toUpperCase()}</Text>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Bookmarks</Text>
      </View>

      <FlatList
        data={bookmarks}
        keyExtractor={(item) => item.url}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <NewsCard
              article={item}
              isBookmarked={true}
              onToggleBookmark={() => handleRemoveBookmark(item)}
            />
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No bookmarks yet.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerDate: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  cardContainer: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
    opacity: 0.6,
  },
});
