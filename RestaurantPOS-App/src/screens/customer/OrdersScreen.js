import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const FILTERS = ['All', 'Active', 'Completed', 'Cancelled'];
const ORDERS = [
  { id: '#ORD-1023', items: 'Chicken Biryani × 2, Mango Shake', total: 'Rs. 1,850', time: 'Today, 1:10 PM', status: 'Preparing', statusColor: '#d97706' },
  { id: '#ORD-1021', items: 'Zinger Burger × 2, Fries', total: 'Rs. 1,950', time: 'Today, 12:45 PM', status: 'Delivered', statusColor: '#16a34a' },
  { id: '#ORD-1018', items: 'Chicken Karahi, Naan × 3', total: 'Rs. 1,450', time: 'Yesterday, 7:30 PM', status: 'Completed', statusColor: '#2563eb' },
  { id: '#ORD-1012', items: 'BBQ Platter for 2', total: 'Rs. 2,400', time: '3 days ago', status: 'Completed', statusColor: '#2563eb' },
  { id: '#ORD-1008', items: 'Beef Burger, Coke', total: 'Rs. 1,200', time: '5 days ago', status: 'Cancelled', statusColor: '#dc2626' },
];

export default function OrdersScreen({ navigation }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? ORDERS : ORDERS.filter((o) => {
    if (filter === 'Active') return ['Pending', 'Preparing', 'On the way'].includes(o.status);
    if (filter === 'Completed') return ['Delivered', 'Completed'].includes(o.status);
    return o.status === filter;
  });

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>My Orders</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterBar}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterChip, { backgroundColor: filter === f ? theme.primary : theme.surface, borderColor: filter === f ? theme.primary : theme.border }]}
          >
            <Text style={[styles.filterText, { color: filter === f ? '#fff' : theme.textSecondary }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 80 }]}>
        {filtered.map((order) => (
          <TouchableOpacity key={order.id} style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]} activeOpacity={0.8}>
            <View style={styles.cardTop}>
              <Text style={[styles.orderId, { color: theme.textPrimary }]}>{order.id}</Text>
              <View style={[styles.badge, { backgroundColor: order.statusColor + '18' }]}>
                <View style={[styles.dot, { backgroundColor: order.statusColor }]} />
                <Text style={[styles.badgeText, { color: order.statusColor }]}>{order.status}</Text>
              </View>
            </View>
            <Text style={[styles.items, { color: theme.textSecondary }]} numberOfLines={1}>{order.items}</Text>
            <View style={styles.cardBottom}>
              <Text style={[styles.total, { color: theme.primary }]}>{order.total}</Text>
              <View style={styles.cardBottomRight}>
                <Text style={[styles.time, { color: theme.textMuted }]}>{order.time}</Text>
                {['Pending', 'Preparing', 'On the way'].includes(order.status) && (
                  <TouchableOpacity
                    onPress={() => navigation.navigate('OrderTracking')}
                    style={[styles.trackBtn, { backgroundColor: theme.primary }]}
                  >
                    <Text style={styles.trackBtnText}>Track</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  title: { fontSize: 22, fontWeight: '800' },
  filterBar: { paddingHorizontal: 20, paddingVertical: 14, gap: 10 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  filterText: { fontSize: 13, fontWeight: '700' },
  list: { paddingHorizontal: 20, paddingTop: 4 },
  card: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  orderId: { fontSize: 15, fontWeight: '700' },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  items: { fontSize: 13, fontWeight: '400', marginBottom: 10 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardBottomRight: { alignItems: 'flex-end', gap: 6 },
  total: { fontSize: 14, fontWeight: '800' },
  time: { fontSize: 12, fontWeight: '400' },
  trackBtn: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },
  trackBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
