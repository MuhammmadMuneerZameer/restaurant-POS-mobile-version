import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const FILTERS = ['All', 'Pending', 'Cooking', 'Ready', 'Dispatched'];
const ORDERS = [
  { id: '#1025', table: 'Table 4', items: ['Zinger Burger × 2', 'Fries × 2'], time: '12:45 PM', status: 'Ready', statusColor: '#16a34a', type: 'Dine-in' },
  { id: '#1026', table: 'Table 7', items: ['BBQ Platter', 'Mango Lassi × 2'], time: '12:52 PM', status: 'Cooking', statusColor: '#d97706', type: 'Dine-in' },
  { id: '#1027', table: 'Delivery', items: ['Chicken Biryani × 3', 'Raita'], time: '12:58 PM', status: 'Pending', statusColor: '#64748b', type: 'Delivery' },
  { id: '#1028', table: 'Table 2', items: ['Beef Burger', 'Coke × 2'], time: '1:05 PM', status: 'Cooking', statusColor: '#d97706', type: 'Dine-in' },
  { id: '#1024', table: 'Takeaway', items: ['Mix Grill Platter', 'Drinks × 3'], time: '12:30 PM', status: 'Dispatched', statusColor: '#2563eb', type: 'Takeaway' },
];

export default function EmployeeOrdersScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? ORDERS : ORDERS.filter((o) => o.status === filter);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Active Orders</Text>
        <View style={[styles.countChip, { backgroundColor: theme.primaryFaint }]}>
          <Text style={[styles.countText, { color: theme.primary }]}>{ORDERS.length} total</Text>
        </View>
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
          <View key={order.id} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={styles.cardTop}>
              <View>
                <Text style={[styles.orderId, { color: theme.textPrimary }]}>{order.id}</Text>
                <Text style={[styles.orderMeta, { color: theme.textSecondary }]}>{order.table} · {order.type} · {order.time}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: order.statusColor + '18' }]}>
                <View style={[styles.dot, { backgroundColor: order.statusColor }]} />
                <Text style={[styles.badgeText, { color: order.statusColor }]}>{order.status}</Text>
              </View>
            </View>
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            {order.items.map((item, i) => (
              <View key={i} style={styles.itemRow}>
                <MaterialIcons name="fiber-manual-record" size={8} color={theme.textMuted} />
                <Text style={[styles.itemText, { color: theme.textSecondary }]}>{item}</Text>
              </View>
            ))}
            <View style={styles.actionRow}>
              {order.status === 'Pending' && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.primary }]}>
                  <Text style={styles.actionBtnText}>Start Cooking</Text>
                </TouchableOpacity>
              )}
              {order.status === 'Cooking' && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#16a34a' }]}>
                  <Text style={styles.actionBtnText}>Mark Ready</Text>
                </TouchableOpacity>
              )}
              {order.status === 'Ready' && (
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#2563eb' }]}>
                  <Text style={styles.actionBtnText}>Dispatch / Serve</Text>
                </TouchableOpacity>
              )}
              {order.status === 'Dispatched' && (
                <View style={[styles.doneChip, { backgroundColor: '#2563eb18' }]}>
                  <MaterialIcons name="check-circle" size={14} color="#2563eb" />
                  <Text style={[styles.doneText, { color: '#2563eb' }]}>Dispatched</Text>
                </View>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  title: { fontSize: 22, fontWeight: '800', flex: 1 },
  countChip: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10 },
  countText: { fontSize: 13, fontWeight: '700' },
  filterBar: { paddingHorizontal: 20, paddingVertical: 14, gap: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  chipText: { fontSize: 13, fontWeight: '700' },
  list: { paddingHorizontal: 20, paddingTop: 4 },
  card: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  orderId: { fontSize: 16, fontWeight: '800', marginBottom: 3 },
  orderMeta: { fontSize: 12, fontWeight: '500' },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  divider: { height: 1, marginBottom: 10 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  itemText: { fontSize: 13, fontWeight: '500' },
  actionRow: { marginTop: 12 },
  actionBtn: { paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  actionBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  doneChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, alignSelf: 'flex-start' },
  doneText: { fontSize: 13, fontWeight: '700' },
});
