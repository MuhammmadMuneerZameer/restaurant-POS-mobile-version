import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const FILTERS = ['All', 'Pending', 'Preparing', 'Ready', 'Delivered'];
const ORDERS = [
  { id: '#1028', customer: 'Usman Ali', table: 'Table 2', items: 'Beef Burger, Coke × 2', total: 'Rs. 1,200', time: '1:05 PM', status: 'Preparing', statusColor: '#d97706', type: 'Dine-in' },
  { id: '#1027', customer: 'Delivery – Johar Town', table: 'Delivery', items: 'Chicken Biryani × 3, Raita', total: 'Rs. 2,100', time: '12:58 PM', status: 'Pending', statusColor: '#64748b', type: 'Delivery' },
  { id: '#1026', customer: 'Sara Malik', table: 'Table 7', items: 'BBQ Platter, Mango Lassi × 2', total: 'Rs. 3,400', time: '12:52 PM', status: 'Ready', statusColor: '#16a34a', type: 'Dine-in' },
  { id: '#1025', customer: 'Bilal Khan', table: 'Table 4', items: 'Zinger Burger × 2, Fries', total: 'Rs. 1,700', time: '12:45 PM', status: 'Delivered', statusColor: '#2563eb', type: 'Dine-in' },
  { id: '#1024', customer: 'Takeaway – Walk-in', table: 'Takeaway', items: 'Mix Grill, Drinks × 3', total: 'Rs. 2,850', time: '12:30 PM', status: 'Delivered', statusColor: '#2563eb', type: 'Takeaway' },
];

export default function AdminOrdersScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? ORDERS : ORDERS.filter((o) => o.status === filter);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Orders</Text>
        <TouchableOpacity style={[styles.filterIconBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="tune" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterBar}>
        {FILTERS.map((f) => (
          <TouchableOpacity key={f} onPress={() => setFilter(f)} style={[styles.chip, { backgroundColor: filter === f ? theme.primary : theme.surface, borderColor: filter === f ? theme.primary : theme.border }]}>
            <Text style={[styles.chipText, { color: filter === f ? '#fff' : theme.textSecondary }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 80 }]}>
        {filtered.map((order) => (
          <TouchableOpacity key={order.id} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]} activeOpacity={0.8}>
            <View style={styles.cardTop}>
              <View>
                <Text style={[styles.orderId, { color: theme.primary }]}>{order.id}</Text>
                <Text style={[styles.customer, { color: theme.textPrimary }]}>{order.customer}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: order.statusColor + '18' }]}>
                <View style={[styles.dot, { backgroundColor: order.statusColor }]} />
                <Text style={[styles.badgeText, { color: order.statusColor }]}>{order.status}</Text>
              </View>
            </View>
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <Text style={[styles.items, { color: theme.textSecondary }]}>{order.items}</Text>
            <View style={styles.cardBottom}>
              <View style={styles.metaLeft}>
                <View style={[styles.metaChip, { backgroundColor: theme.inputBg }]}>
                  <MaterialIcons name="table-restaurant" size={12} color={theme.textMuted} />
                  <Text style={[styles.metaText, { color: theme.textMuted }]}>{order.table}</Text>
                </View>
                <View style={[styles.metaChip, { backgroundColor: theme.inputBg }]}>
                  <MaterialIcons name="schedule" size={12} color={theme.textMuted} />
                  <Text style={[styles.metaText, { color: theme.textMuted }]}>{order.time}</Text>
                </View>
              </View>
              <Text style={[styles.total, { color: theme.primary }]}>{order.total}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  title: { fontSize: 22, fontWeight: '800' },
  filterIconBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  filterBar: { paddingHorizontal: 20, paddingVertical: 14, gap: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  chipText: { fontSize: 13, fontWeight: '700' },
  list: { paddingHorizontal: 20, paddingTop: 4 },
  card: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  orderId: { fontSize: 13, fontWeight: '700', marginBottom: 3 },
  customer: { fontSize: 15, fontWeight: '700' },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  divider: { height: 1, marginBottom: 10 },
  items: { fontSize: 13, fontWeight: '400', marginBottom: 12 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaLeft: { flexDirection: 'row', gap: 8 },
  metaChip: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  metaText: { fontSize: 11, fontWeight: '600' },
  total: { fontSize: 15, fontWeight: '800' },
});
