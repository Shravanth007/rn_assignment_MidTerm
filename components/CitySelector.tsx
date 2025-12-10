import { CITIES } from '@/constants/Cities';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

interface CitySelectorProps {
  visible: boolean;
  onClose: () => void;
  onSelectCity: (city: string) => void;
  currentCity: string;
}

export const CitySelector: React.FC<CitySelectorProps> = ({ visible, onClose, onSelectCity, currentCity }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />
        <View style={[styles.modalView, { backgroundColor: theme.card }]}>
          <View style={styles.pullBarContainer}>
            <View style={styles.pullBar} />
          </View>

          <View style={styles.header}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Select Location</Text>
            <TouchableOpacity onPress={onClose} style={[styles.closeButton, { backgroundColor: theme.border }]}>
              <Ionicons name="close" size={20} color={theme.text} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={CITIES}
            keyExtractor={(item) => item}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.cityItem,
                  { borderBottomColor: theme.border },
                  item === currentCity && { backgroundColor: theme.background + '80' }
                ]}
                onPress={() => {
                  onSelectCity(item);
                  onClose();
                }}
              >
                <View style={styles.cityRow}>
                  <Ionicons
                    name={item === currentCity ? "location" : "location-outline"}
                    size={22}
                    color={item === currentCity ? theme.primary : theme.icon}
                    style={{ marginRight: 12 }}
                  />
                  <Text style={[
                    styles.cityText,
                    { color: theme.text },
                    item === currentCity && { color: theme.primary, fontWeight: '700' }
                  ]}>{item}</Text>
                </View>
                {item === currentCity && (
                  <Ionicons name="checkmark-circle" size={22} color={theme.primary} />
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalView: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
    height: '70%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 20,
  },
  pullBarContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  pullBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CCC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
  },
  closeButton: {
    padding: 6,
    borderRadius: 50,
  },
  cityItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityText: {
    fontSize: 17,
    fontWeight: '500',
  },
});
