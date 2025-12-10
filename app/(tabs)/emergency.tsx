import { EmergencyCard } from '@/components/EmergencyCard';
import { Colors } from '@/constants/Colors';
import { EMERGENCY_ALERTS } from '@/constants/EmergencyData';
import React from 'react';
import { FlatList, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function EmergencyScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.background, borderColor: theme.border }]}>
        <Text style={[styles.headerDate, { color: theme.textSecondary }]}>{date.toUpperCase()}</Text>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Emergency</Text>
      </View>
      <FlatList
        data={EMERGENCY_ALERTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <EmergencyCard alert={item} />}
        contentContainerStyle={styles.listContent}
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
  },
});
