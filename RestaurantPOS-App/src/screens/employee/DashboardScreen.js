import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const STATS = [
  { label: 'Open Tasks', value: '8', icon: 'assignment', color: '#2563eb' },
  { label: 'Completed', value: '23', icon: 'check-circle', color: '#16a34a' },
  { label: 'Avg. Time', value: '14m', icon: 'schedule', color: '#d97706' },
  { label: 'Efficiency', value: '94%', icon: 'trending-up', color: '#7c3aed' },
];

const RECENT_ACTIVITY = [
  { id: 1, title: 'Order #1025 ready', desc: 'Table 4 — Zinger Burger × 2', time: '2 min ago', icon: 'restaurant', color: '#16a34a' },
  { id: 2, title: 'Low stock alert', desc: 'Chicken breast — 2kg left', time: '15 min ago', icon: 'warning', color: '#d97706' },
  { id: 3, title: 'New order received', desc: 'Table 7 — BBQ Platter, Drinks', time: '22 min ago', icon: 'add-circle', color: '#2563eb' },
  { id: 4, title: 'Order #1023 dispatched', desc: 'Delivery to Johar Town', time: '40 min ago', icon: 'delivery-dining', color: '#7c3aed' },
];

const ACTIVE_ORDERS = [
  { id: '#1025', table: 'Table 4', items: 'Zinger × 2, Fries', status: 'Ready', statusColor: '#16a34a' },
  { id: '#1026', table: 'Table 7', items: 'BBQ Platter, Lassi', status: 'Cooking', statusColor: '#d97706' },
  { id: '#1027', table: 'Delivery', items: 'Biryani × 3', status: 'Pending', statusColor: '#64748b' },
];

export default function EmployeeDashboardScreen() {
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <View style={[styles.logoBox, { backgroundColor: theme.primary }]}>
          <MaterialIcons name="domain" size={20} color="#fff" />
        </View>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Enterprise</Text>
          <Text style={[styles.headerSub, { color: theme.primary }]}>STAFF PORTAL</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={[styles.iconBtn, { backgroundColor: theme.inputBg }]}>
            <MaterialIcons name="notifications-none" size={22} color={theme.textSecondary} />
            <View style={[styles.notifDot, { backgroundColor: theme.primary }]} />
          </TouchableOpacity>
          <TouchableOpacity onPress={logout} style={[styles.iconBtn, { backgroundColor: theme.inputBg }]}>
            <MaterialIcons name="logout" size={20} color={theme.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>

        {/* Welcome Card */}
        <LinearGradient
          colors={[theme.gradientStart, theme.gradientEnd]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.welcomeCard}
        >
          <View>
            <Text style={styles.welcomeGreeting}>Good Morning 👋</Text>
            <Text style={styles.welcomeName}>{user?.name ?? 'Staff Member'}</Text>
            <Text style={styles.welcomeRole}>{user?.jobTitle ?? 'Staff'} · {user?.shift ?? 'Morning Shift'}</Text>
          </View>
          <View style={styles.welcomeActions}>
            <TouchableOpacity style={styles.clockBtn}>
              <MaterialIcons name="logout" size={16} color={theme.primary} />
              <Text style={[styles.clockBtnText, { color: theme.primary }]}>Clock Out</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shiftBtn}>
              <Text style={styles.shiftBtnText}>Shift Logs</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {STATS.map((s) => (
            <View key={s.label} style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={[styles.statIconBox, { backgroundColor: s.color + '18' }]}>
                <MaterialIcons name={s.icon} size={22} color={s.color} />
              </View>
              <Text style={[styles.statValue, { color: theme.textPrimary }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Active Orders */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Active Orders</Text>
          <View style={[styles.countBadge, { backgroundColor: theme.primaryFaint }]}>
            <Text style={[styles.countText, { color: theme.primary }]}>{ACTIVE_ORDERS.length}</Text>
          </View>
        </View>
        <View style={styles.sectionPad}>
          {ACTIVE_ORDERS.map((order) => (
            <TouchableOpacity key={order.id} style={[styles.orderRow, { backgroundColor: theme.surface, borderColor: theme.border }]} activeOpacity={0.8}>
              <View style={styles.orderLeft}>
                <Text style={[styles.orderNum, { color: theme.textPrimary }]}>{order.id}</Text>
                <Text style={[styles.orderTable, { color: theme.textSecondary }]}>{order.table}</Text>
              </View>
              <Text style={[styles.orderItems, { color: theme.textSecondary }]} numberOfLines={1}>{order.items}</Text>
              <View style={[styles.statusBadge, { backgroundColor: order.statusColor + '18' }]}>
                <Text style={[styles.statusText, { color: order.statusColor }]}>{order.status}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Activity */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Recent Activity</Text>
        </View>
        <View style={styles.sectionPad}>
          {RECENT_ACTIVITY.map((act) => (
            <View key={act.id} style={[styles.actCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={[styles.actIconBox, { backgroundColor: act.color + '18' }]}>
                <MaterialIcons name={act.icon} size={20} color={act.color} />
              </View>
              <View style={styles.actInfo}>
                <Text style={[styles.actTitle, { color: theme.textPrimary }]}>{act.title}</Text>
                <Text style={[styles.actDesc, { color: theme.textSecondary }]}>{act.desc}</Text>
              </View>
              <Text style={[styles.actTime, { color: theme.textMuted }]}>{act.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  logoBox: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  headerCenter: { flex: 1 },
  headerTitle: { fontSize: 16, fontWeight: '800', lineHeight: 18 },
  headerSub: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  notifDot: { position: 'absolute', top: 7, right: 7, width: 8, height: 8, borderRadius: 4, borderWidth: 1.5, borderColor: '#fff' },
  welcomeCard: { marginHorizontal: 20, marginTop: 20, borderRadius: 20, padding: 20, gap: 16 },
  welcomeGreeting: { color: '#ffffffcc', fontSize: 13, fontWeight: '500', marginBottom: 4 },
  welcomeName: { color: '#fff', fontSize: 22, fontWeight: '900', marginBottom: 2 },
  welcomeRole: { color: '#ffffffcc', fontSize: 13, fontWeight: '500' },
  welcomeActions: { flexDirection: 'row', gap: 10 },
  clockBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 12 },
  clockBtnText: { fontSize: 13, fontWeight: '700' },
  shiftBtn: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 12, borderWidth: 1.5, borderColor: '#ffffff60' },
  shiftBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 12, marginTop: 20 },
  statCard: { width: '47%', borderRadius: 16, borderWidth: 1, padding: 16, gap: 6 },
  statIconBox: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  statValue: { fontSize: 24, fontWeight: '900' },
  statLabel: { fontSize: 12, fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, marginTop: 24, marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '800', flex: 1 },
  countBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  countText: { fontSize: 13, fontWeight: '700' },
  sectionPad: { paddingHorizontal: 20 },
  orderRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  orderLeft: { width: 56 },
  orderNum: { fontSize: 14, fontWeight: '700' },
  orderTable: { fontSize: 11, fontWeight: '500' },
  orderItems: { flex: 1, fontSize: 13, fontWeight: '500' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '700' },
  actCard: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  actIconBox: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  actInfo: { flex: 1 },
  actTitle: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  actDesc: { fontSize: 12, fontWeight: '400' },
  actTime: { fontSize: 11, fontWeight: '400' },
});
