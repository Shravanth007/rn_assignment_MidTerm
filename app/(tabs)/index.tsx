import { CitySelector } from '@/components/CitySelector';
import { NewsCard } from '@/components/NewsCard';
import { DEFAULT_CITY } from '@/constants/Cities';
import { Colors } from '@/constants/Colors';
import { fetchNews } from '@/services/api';
import { getBookmarks, getSelectedCity, removeBookmark, saveBookmark, saveSelectedCity } from '@/services/storage';
import { News } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NewsScreen() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState(DEFAULT_CITY);
  const [bookmarks, setBookmarks] = useState<News[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const loadData = async () => {
    setLoading(true);
    const savedCity = await getSelectedCity();
    const currentCity = savedCity || DEFAULT_CITY;
    setCity(currentCity);

    const [fetchedNews, fetchedBookmarks] = await Promise.all([
      fetchNews(currentCity),
      getBookmarks()
    ]);

    setNews(fetchedNews);
    setBookmarks(fetchedBookmarks);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      getBookmarks().then(setBookmarks);
    }, [])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchNews(city).then(setNews);
    setRefreshing(false);
  }, [city]);

  const handleCityChange = async (newCity: string) => {
    setCity(newCity);
    saveSelectedCity(newCity);
    setLoading(true);
    const fetchedNews = await fetchNews(newCity);
    setNews(fetchedNews);
    setLoading(false);
  };

  const toggleBookmark = async (article: News) => {
    const isBookmarked = bookmarks.some(b => b.url === article.url);
    let newBookmarks;
    if (isBookmarked) {
      await removeBookmark(article.url);
      newBookmarks = bookmarks.filter(b => b.url !== article.url);
    } else {
      await saveBookmark(article);
      newBookmarks = [...bookmarks, article];
    }
    setBookmarks(newBookmarks);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.background, borderColor: theme.border }]}>
        <View>
          <Text style={[styles.headerDate, { color: theme.textSecondary }]}>{date.toUpperCase()}</Text>
          <Text style={[styles.headerTitle, { color: theme.text }]}>City Pulse</Text>
        </View>
        <TouchableOpacity
          style={[styles.cityButton, { backgroundColor: theme.card }]}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="location-sharp" size={16} color={theme.tint} />
          <Text style={[styles.cityButtonText, { color: theme.tint }]}>{city}</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={theme.tint} />
        </View>
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item, index) => item.url ? `${item.url}-${index}` : `news-${index}`}
          renderItem={({ item }) => (
            <View style={styles.cardContainer}>
              <NewsCard
                article={item}
                isBookmarked={bookmarks.some(b => b.url === item.url)}
                onToggleBookmark={() => toggleBookmark(item)}
              />
            </View>
          )}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.tint} />
          }
          ListEmptyComponent={
            <View style={styles.centered}>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No news found for {city}.</Text>
            </View>
          }
        />
      )}

      <CitySelector
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelectCity={handleCityChange}
        currentCity={city}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  cityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cityButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    opacity: 0.6,
  },
});
