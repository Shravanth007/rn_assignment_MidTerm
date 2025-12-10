import { Colors } from '@/constants/Colors';
import { News } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

interface NewsCardProps {
  article: News;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, isBookmarked, onToggleBookmark }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const router = useRouter();

  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return null;
  };

  const timeDisplay = getTimeAgo(article.date) || formattedDate;

  const handlePress = () => {
    router.push({
      pathname: '/article',
      params: { url: article.url }
    });
  };

  return (
    <TouchableOpacity
      style={StyleSheet.flatten([
        styles.container,
        {
          backgroundColor: theme.card,
          shadowColor: theme.text,
        }
      ])}
      activeOpacity={0.9}
      onPress={handlePress}
    >
      <View style={styles.imageContainer}>
        {article.image ? (
          <Image
            source={{ uri: article.image }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.image, styles.placeholder, { backgroundColor: theme.background }]}>
            <Ionicons name="newspaper" size={40} color={theme.icon} />
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.metaHeader}>
          <View style={[styles.sourcePill, { backgroundColor: theme.background }]}>
            <Text style={[styles.sourceText, { color: theme.tint }]}>
              {article.source.name}
            </Text>
          </View>
          <Text style={[styles.timeText, { color: theme.textSecondary }]}>
            {timeDisplay}
          </Text>
        </View>

        <Text style={[styles.title, { color: theme.text }]} numberOfLines={3}>
          {article.title}
        </Text>

        {article.description && (
          <Text style={[styles.summary, { color: theme.textSecondary }]} numberOfLines={2}>
            {article.description}
          </Text>
        )}

        <View style={styles.footer}>
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                onToggleBookmark();
              }}
              style={[styles.actionButton, { backgroundColor: theme.background }]}
              hitSlop={10}
            >
              <Ionicons
                name={isBookmarked ? "bookmark" : "bookmark-outline"}
                size={20}
                color={isBookmarked ? theme.tint : theme.icon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.08)',
      }
    })
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingTop: 14,
  },
  metaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sourcePill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  sourceText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 18, // Reduced from 20 for better fit on small screens
    fontWeight: '800',
    lineHeight: 25,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  summary: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
