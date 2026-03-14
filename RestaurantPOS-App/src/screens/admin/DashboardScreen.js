import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const KPIS = [
  { label: "Today's Orders", value: '142', icon: 'receipt-long', color: '#2563eb', trend: '+12%' },
  { label: 'Revenue', value: 'Rs. 87k', icon: 'payments', color: '#16a34a', trend: '+8%' },
  { label: 'Pending', value: '14', icon: 'pending', color: '#d97706', trend: '-3' },
  { label: 'Completed', value: '128', icon: 'check-circle', color: '#7c3aed', trend: '+5%' },
];

const RECENT_ORDERS = [
  { id: '#1028', customer: 'Usman Ali', table: 'Table 2', total: 'Rs. 1,200', status: 'Preparing', statusColor: '#d97706' },
  { id: '#1027', customer: 'Delivery — Johar Town', table: 'Delivery', total: 'Rs. 2,100', status: 'Pending', statusColor: '#64748b' },
  { id: '#1026', customer: 'Sara Malik', table: 'Table 7', total: 'Rs. 3,400', status: 'Ready', statusColor: '#16a34a' },
  { id: '#1025', customer: 'Bilal Khan', table: 'Table 4', total: 'Rs. 1,700', status: 'Delivered', statusColor: '#2563eb' },
];

const LOW_STOCK = [
  { name: 'Chicken Breast', stock: '2 kg', threshold: '5 kg', urgent: true },
  { name: 'Mozzarella Cheese', stock: '400g', threshold: '1 kg', urgent: true },
  { name: 'Burger Buns', stock: '18 pcs', threshold: '50 pcs', urgent: false },
];

const TOP_ITEMS = [
  { name: 'Zinger Burger', sold: 48, pct: 85 },
  { name: 'Chicken Biryani', sold: 36, pct: 64 },
  { name: 'BBQ Platter', sold: 29, pct: 52 },
  { name: 'Mango Shake', sold: 22, pct: 39 },
];

export default function AdminDashboardScreen() {
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <View>
          <Text style={[styles.headerSub, { color: theme.textSecondary }]}>Gusto Admin</Text>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Dashboard</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={[styles.iconBtn, { backgroundColor: theme.inputBg }]}>
            <MaterialIcons name="notifications-none" size={22} color={theme.textSecondary} />
            <View style={[styles.notifDot, { backgroundColor: theme.primary }]} />
          </TouchableOpacity>
          <TouchableOpacity onPress={logout} style={[styles.avatarBtn, { backgroundColor: theme.primary }]}>
            <Text style={styles.avatarText}>{user?.name?.[0] ?? 'A'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>

        {/* Welcome strip */}
        <LinearGradient
          colors={[theme.gradientStart, theme.gradientEnd]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={styles.welcomeStrip}
        >
          <Text style={styles.welcomeText}>
            Welcome back, <Text style={{ fontWeight: '900' }}>{user?.name ?? 'Admin'}</Text>
          </Text>
          <Text style={styles.welcomeSub}>{user?.title ?? 'Store Manager'} · {new Date().toLocaleDateString('en-PK', { weekday: 'long', month: 'short', day: 'numeric' })}</Text>
        </LinearGradient>

        {/* KPI Cards */}
        <View style={styles.kpiGrid}>
          {KPIS.map((kpi) => (
            <View key={kpi.label} style={[styles.kpiCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={[styles.kpiIconBox, { backgroundColor: kpi.color + '18' }]}>
                <MaterialIcons name={kpi.icon} size={22} color={kpi.color} />
              </View>
              <Text style={[styles.kpiValue, { color: theme.textPrimary }]}>{kpi.value}</Text>
              <Text style={[styles.kpiLabel, { color: theme.textSecondary }]}>{kpi.label}</Text>
              <View style={[styles.kpiTrend, { backgroundColor: '#16a34a18' }]}>
                <MaterialIcons name="trending-up" size={11} color="#16a34a" />
                <Text style={[styles.kpiTrendText, { color: '#16a34a' }]}>{kpi.trend}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Orders */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Recent Orders</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: theme.primary }]}>View All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.pad}>
          <View style={[styles.tableCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={[styles.tableHeader, { borderBottomColor: theme.border }]}>
              {['Order', 'Customer', 'Total', 'Status'].map((h) => (
                <Text key={h} style={[styles.tableHeaderCell, { color: theme.textMuted, flex: h === 'Customer' ? 2 : 1 }]}>{h}</Text>
              ))}
            </View>
            {RECENT_ORDERS.map((order, idx) => (
              <View key={order.id} style={[styles.tableRow, idx < RECENT_ORDERS.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }]}>
                <Text style={[styles.tableCell, { color: theme.primary, flex: 1 }]}>{order.id}</Text>
                <Text style={[styles.tableCell, { color: theme.textPrimary, flex: 2 }]} numberOfLines={1}>{order.customer}</Text>
                <Text style={[styles.tableCell, { color: theme.textPrimary, flex: 1 }]}>{order.total}</Text>
                <View style={[styles.statusBadge, { backgroundColor: order.statusColor + '18', flex: 1 }]}>
                  <Text style={[styles.statusText, { color: order.statusColor }]}>{order.status}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Top Selling Items */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Top Sellers Today</Text>
        </View>
        <View style={styles.pad}>
          <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            {TOP_ITEMS.map((item, idx) => (
              <View key={item.name} style={[styles.topItemRow, idx < TOP_ITEMS.length - 1 && { marginBottom: 16 }]}>
                <View style={styles.topItemInfo}>
                  <Text style={[styles.topItemName, { color: theme.textPrimary }]}>{item.name}</Text>
                  <Text style={[styles.topItemSold, { color: theme.textSecondary }]}>{item.sold} sold</Text>
                </View>
                <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
                  <View style={[styles.progressFill, { width: `${item.pct}%`, backgroundColor: theme.primary }]} />
                </View>
                <Text style={[styles.topItemPct, { color: theme.primary }]}>{item.pct}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Low Stock Alerts */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Stock Alerts</Text>
          <View style={[styles.alertBadge, { backgroundColor: '#dc262618' }]}>
            <Text style={[styles.alertBadgeText, { color: '#dc2626' }]}>{LOW_STOCK.filter((s) => s.urgent).length} Critical</Text>
          </View>
        </View>
        <View style={styles.pad}>
          {LOW_STOCK.map((item) => (
            <View key={item.name} style={[styles.stockCard, { backgroundColor: theme.surface, borderColor: item.urgent ? '#dc262640' : theme.border }]}>
              <View style={[styles.stockIcon, { backgroundColor: item.urgent ? '#dc262618' : '#d9780618' }]}>
                <MaterialIcons name={item.urgent ? 'error-outline' : 'warning'} size={20} color={item.urgent ? '#dc2626' : '#d97706'} />
              </View>
              <View style={styles.stockInfo}>
                <Text style={[styles.stockName, { color: theme.textPrimary }]}>{item.name}</Text>
                <Text style={[styles.stockDetail, { color: theme.textSecondary }]}>
                  Current: <Text style={{ color: item.urgent ? '#dc2626' : '#d97706', fontWeight: '700' }}>{item.stock}</Text>
                  {' '}· Min: {item.threshold}
                </Text>
              </View>
              <TouchableOpacity style={[styles.reorderBtn, { borderColor: item.urgent ? '#dc262660' : '#d9780660' }]}>
                <Text style={[styles.reorderText, { color: item.urgent ? '#dc2626' : '#d97706' }]}>Reorder</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  headerSub: { fontSize: 11, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 2 },
  headerTitle: { fontSize: 22, fontWeight: '900' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  notifDot: { position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: 4, borderWidth: 1.5, borderColor: '#fff' },
  avatarBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  welcomeStrip: { marginHorizontal: 20, marginTop: 20, borderRadius: 16, padding: 16 },
  welcomeText: { color: '#fff', fontSize: 15, fontWeight: '600', marginBottom: 4 },
  welcomeSub: { color: '#ffffffcc', fontSize: 12, fontWeight: '500' },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 12, marginTop: 20 },
  kpiCard: { width: (width - 52) / 2, borderRadius: 16, borderWidth: 1, padding: 14, gap: 6 },
  kpiIconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  kpiValue: { fontSize: 22, fontWeight: '900', marginTop: 4 },
  kpiLabel: { fontSize: 12, fontWeight: '500' },
  kpiTrend: { flexDirection: 'row', alignItems: 'center', gap: 3, alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  kpiTrendText: { fontSize: 11, fontWeight: '700' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 24, marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  seeAll: { fontSize: 13, fontWeight: '600' },
  pad: { paddingHorizontal: 20 },
  tableCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  tableHeader: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  tableHeaderCell: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5, textTransform: 'uppercase' },
  tableRow: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 12, alignItems: 'center' },
  tableCell: { fontSize: 13, fontWeight: '600' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 7, alignSelf: 'flex-start' },
  statusText: { fontSize: 11, fontWeight: '700' },
  card: { borderRadius: 16, borderWidth: 1, padding: 16 },
  topItemRow: {},
  topItemInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  topItemName: { fontSize: 14, fontWeight: '700' },
  topItemSold: { fontSize: 13, fontWeight: '500' },
  progressTrack: { height: 6, borderRadius: 3, overflow: 'hidden', marginBottom: 4 },
  progressFill: { height: '100%', borderRadius: 3 },
  topItemPct: { fontSize: 12, fontWeight: '700', textAlign: 'right' },
  alertBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  alertBadgeText: { fontSize: 12, fontWeight: '700' },
  stockCard: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, borderWidth: 1.5, padding: 14, marginBottom: 10 },
  stockIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stockInfo: { flex: 1 },
  stockName: { fontSize: 14, fontWeight: '700', marginBottom: 3 },
  stockDetail: { fontSize: 12, fontWeight: '400' },
  reorderBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, borderWidth: 1.5 },
  reorderText: { fontSize: 12, fontWeight: '700' },
});
