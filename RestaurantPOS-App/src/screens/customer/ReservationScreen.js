import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const today = new Date();
const DATE_SLOTS = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(today);
  d.setDate(today.getDate() + i);
  return { date: d.getDate(), day: DAYS[d.getDay()], full: d };
});

const TIME_SLOTS = ['12:00', '12:30', '1:00', '1:30', '2:00', '7:00', '7:30', '8:00', '8:30', '9:00'];
const DISABLED_TIMES = ['12:30', '1:30', '8:00'];

const TABLE_PREFS = [
  { key: 'window', label: 'Window Table', icon: 'wb-sunny', desc: 'Great city view' },
  { key: 'booth', label: 'Cozy Booth', icon: 'weekend', desc: 'Private & quiet' },
  { key: 'outdoor', label: 'Outdoor', icon: 'park', desc: 'Garden seating' },
];

export default function ReservationScreen({ navigation }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState(0);
  const [guests, setGuests] = useState(2);
  const [selectedTime, setSelectedTime] = useState(null);
  const [tablePref, setTablePref] = useState('window');

  const handleConfirm = () => {
    if (!selectedTime) {
      Alert.alert('Select Time', 'Please choose a time slot.');
      return;
    }
    Alert.alert(
      'Reservation Confirmed!',
      `Table booked for ${guests} guests on ${DATE_SLOTS[selectedDate].day}, ${DATE_SLOTS[selectedDate].date} at ${selectedTime}.`,
      [{ text: 'Great!', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="arrow-back" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Reserve a Table</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>

        {/* Date Picker */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Select Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateScroll}>
            {DATE_SLOTS.map((slot, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => setSelectedDate(idx)}
                style={[
                  styles.dateChip,
                  {
                    backgroundColor: selectedDate === idx ? theme.primary : theme.surface,
                    borderColor: selectedDate === idx ? theme.primary : theme.border,
                  },
                ]}
                activeOpacity={0.8}
              >
                <Text style={[styles.dateDayText, { color: selectedDate === idx ? '#ffffffcc' : theme.textMuted }]}>
                  {slot.day}
                </Text>
                <Text style={[styles.dateDateText, { color: selectedDate === idx ? '#fff' : theme.textPrimary }]}>
                  {slot.date}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Guest Count */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Number of Guests</Text>
          <View style={[styles.guestRow, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <TouchableOpacity
              onPress={() => setGuests((g) => Math.max(1, g - 1))}
              style={[styles.guestBtn, { backgroundColor: theme.inputBg }]}
            >
              <MaterialIcons name="remove" size={22} color={theme.textSecondary} />
            </TouchableOpacity>
            <View style={styles.guestCenter}>
              <Text style={[styles.guestCount, { color: theme.textPrimary }]}>{guests}</Text>
              <Text style={[styles.guestLabel, { color: theme.textSecondary }]}>
                {guests === 1 ? 'Guest' : 'Guests'}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setGuests((g) => Math.min(12, g + 1))}
              style={[styles.guestBtn, { backgroundColor: theme.primary }]}
            >
              <MaterialIcons name="add" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Time Slots */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Available Times</Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((time) => {
              const disabled = DISABLED_TIMES.includes(time);
              const selected = selectedTime === time;
              return (
                <TouchableOpacity
                  key={time}
                  disabled={disabled}
                  onPress={() => setSelectedTime(time)}
                  style={[
                    styles.timeChip,
                    {
                      backgroundColor: disabled
                        ? theme.inputBg
                        : selected
                        ? theme.primary
                        : theme.surface,
                      borderColor: disabled
                        ? theme.border
                        : selected
                        ? theme.primary
                        : theme.border,
                      opacity: disabled ? 0.5 : 1,
                    },
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.timeText, {
                    color: disabled ? theme.textMuted : selected ? '#fff' : theme.textPrimary,
                  }]}>
                    {time}
                  </Text>
                  {disabled && (
                    <Text style={[styles.bookedText, { color: theme.textMuted }]}>Booked</Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Table Preference */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Table Preference</Text>
          <View style={styles.tableGrid}>
            {TABLE_PREFS.map((pref) => (
              <TouchableOpacity
                key={pref.key}
                onPress={() => setTablePref(pref.key)}
                style={[
                  styles.tableCard,
                  {
                    backgroundColor: tablePref === pref.key ? theme.primaryFaint : theme.surface,
                    borderColor: tablePref === pref.key ? theme.primary : theme.border,
                    borderWidth: tablePref === pref.key ? 2 : 1,
                  },
                ]}
                activeOpacity={0.8}
              >
                <View style={[styles.tableIconBox, { backgroundColor: tablePref === pref.key ? theme.primary : theme.inputBg }]}>
                  <MaterialIcons name={pref.icon} size={22} color={tablePref === pref.key ? '#fff' : theme.textSecondary} />
                </View>
                <Text style={[styles.tableName, { color: theme.textPrimary }]}>{pref.label}</Text>
                <Text style={[styles.tableDesc, { color: theme.textMuted }]}>{pref.desc}</Text>
                {tablePref === pref.key && (
                  <MaterialIcons name="check-circle" size={16} color={theme.primary} style={styles.checkIcon} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Summary */}
        <View style={[styles.summaryBanner, { backgroundColor: theme.primaryFaint, borderColor: theme.primary + '40', marginHorizontal: 20 }]}>
          <MaterialIcons name="info-outline" size={16} color={theme.primary} />
          <Text style={[styles.summaryText, { color: theme.primary }]}>
            Free booking · Cancel up to 2 hours before
          </Text>
        </View>
      </ScrollView>

      {/* Confirm Button */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 12, backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <TouchableOpacity onPress={handleConfirm} activeOpacity={0.85} style={styles.confirmWrapper}>
          <LinearGradient
            colors={[theme.gradientStart, theme.gradientEnd]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.confirmBtn}
          >
            <MaterialIcons name="event-available" size={20} color="#fff" />
            <Text style={styles.confirmBtnText}>Confirm Reservation</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  backBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  section: { paddingHorizontal: 20, marginTop: 22 },
  sectionTitle: { fontSize: 15, fontWeight: '800', marginBottom: 14 },
  dateScroll: { gap: 10 },
  dateChip: { alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14, borderWidth: 1.5, minWidth: 58 },
  dateDayText: { fontSize: 11, fontWeight: '600', marginBottom: 4 },
  dateDateText: { fontSize: 18, fontWeight: '900' },
  guestRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16 },
  guestBtn: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  guestCenter: { flex: 1, alignItems: 'center' },
  guestCount: { fontSize: 32, fontWeight: '900' },
  guestLabel: { fontSize: 13, fontWeight: '500', marginTop: -2 },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', minWidth: 72 },
  timeText: { fontSize: 14, fontWeight: '700' },
  bookedText: { fontSize: 10, fontWeight: '500', marginTop: 2 },
  tableGrid: { flexDirection: 'row', gap: 10 },
  tableCard: { flex: 1, borderRadius: 16, padding: 14, alignItems: 'center', gap: 8, position: 'relative' },
  tableIconBox: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tableName: { fontSize: 12, fontWeight: '700', textAlign: 'center' },
  tableDesc: { fontSize: 11, fontWeight: '500', textAlign: 'center' },
  checkIcon: { position: 'absolute', top: 8, right: 8 },
  summaryBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 12, borderWidth: 1, padding: 12, marginTop: 20 },
  summaryText: { fontSize: 13, fontWeight: '600', flex: 1 },
  bottomBar: { paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1 },
  confirmWrapper: { borderRadius: 16, overflow: 'hidden' },
  confirmBtn: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  confirmBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
