import { Colors } from '@/constants/Colors';
import { EmergencyAlert } from '@/constants/EmergencyData';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, StyleSheet, Text, useColorScheme, View } from 'react-native';

interface EmergencyCardProps {
  alert: EmergencyAlert;
}

export const EmergencyCard: React.FC<EmergencyCardProps> = ({ alert }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const emergencyColors = theme.emergency;

  let alertColor = emergencyColors.low;
  let iconName: keyof typeof Ionicons.glyphMap = 'information-circle';

  if (alert.level === 'high') {
    alertColor = emergencyColors.high;
    iconName = 'alert-circle';
  } else if (alert.level === 'medium') {
    alertColor = emergencyColors.medium;
    iconName = 'warning';
  }

  return (
    <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.text }]}>
      <View style={[styles.strip, { backgroundColor: alertColor }]} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Ionicons name={iconName} size={24} color={alertColor} style={{ marginRight: 8 }} />
            <Text style={[styles.title, { color: theme.text }]}>{alert.title}</Text>
          </View>
          <Text style={[styles.date, { color: theme.textSecondary }]}>
            {new Date(alert.date).toLocaleDateString()}
          </Text>
        </View>

        <Text style={[styles.description, { color: theme.textSecondary }]}>
          {alert.description}
        </Text>

        <View style={[styles.badge, { backgroundColor: alertColor + '20' }]}>
          <Text style={[styles.badgeText, { color: alertColor }]}>{alert.level.toUpperCase()} PRIORITY</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      }
    })
  },
  strip: {
    width: 6,
    height: '100%',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
    paddingRight: 8,
  },
  date: {
    fontSize: 12,
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  }
});
