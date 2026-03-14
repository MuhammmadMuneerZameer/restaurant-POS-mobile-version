import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');

const KPIS = [
  { label: 'Total Sales', value: 'Rs. 45.2k', trend: '+12%', icon: 'payments', color: '#16a34a' },
  { label: 'Total Orders', value: '1,240', trend: '+5%', icon: 'receipt-long', color: '#2563eb' },
  { label: 'Avg. Order', value: 'Rs. 965', trend: '+2%', icon: 'trending-up', color: '#7c3aed' },
  { label: 'Cancelled', value: '12', trend: '-8%', trendDown: true, icon: 'cancel', color: '#dc2626' },
];

// Bar chart data: 7-day sales in thousands
const DAILY_SALES = [
  { day: 'Mon', value: 32 },
  { day: 'Tue', value: 45 },
  { day: 'Wed', value: 38 },
  { day: 'Thu', value: 52 },
  { day: 'Fri', value: 68 },
  { day: 'Sat', value: 75 },
  { day: 'Sun', value: 58 },
];
const MAX_SALES = Math.max(...DAILY_SALES.map((d) => d.value));

const TOP_ITEMS = [
  { name: 'Zinger Burger', orders: 248, revenue: 'Rs. 210.8k', pct: 90 },
  { name: 'Chicken Biryani', orders: 186, revenue: 'Rs. 139.5k', pct: 67 },
  { name: 'BBQ Platter', orders: 142, revenue: 'Rs. 340.8k', pct: 51 },
  { name: 'Mango Shake', orders: 118, revenue: 'Rs. 41.3k', pct: 43 },
  { name: 'Beef Burger', orders: 97, revenue: 'Rs. 92.2k', pct: 35 },
];

const DAILY_TABLE = [
  { date: 'Mar 13', orders: 142, sales: 'Rs. 87.4k', delivery: 'Rs. 31.2k', takeaway: 'Rs. 22.1k', dine: 'Rs. 34.1k' },
  { date: 'Mar 12', orders: 128, sales: 'Rs. 75.2k', delivery: 'Rs. 28.4k', takeaway: 'Rs. 18.8k', dine: 'Rs. 28.0k' },
  { date: 'Mar 11', orders: 156, sales: 'Rs. 94.8k', delivery: 'Rs. 38.2k', takeaway: 'Rs. 24.2k', dine: 'Rs. 32.4k' },
  { date: 'Mar 10', orders: 112, sales: 'Rs. 68.1k', delivery: 'Rs. 24.6k', takeaway: 'Rs. 16.0k', dine: 'Rs. 27.5k' },
];

const CUSTOMER_SPLIT = [
  { label: 'Returning', pct: 75, color: '#2563eb' },
  { label: 'New', pct: 25, color: '#7c3aed' },
];

export default function ReportsScreen({ navigation }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [selectedMonth, setSelectedMonth] = useState('March 2026');

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="arrow-back" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Reports & Analytics</Text>
        <TouchableOpacity style={[styles.downloadBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="download" size={18} color={theme.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>

        {/* Month Selector */}
        <View style={[styles.monthRow, { paddingHorizontal: 20, marginTop: 16 }]}>
          <TouchableOpacity style={[styles.monthChip, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <MaterialIcons name="calendar-today" size={16} color={theme.primary} />
            <Text style={[styles.monthText, { color: theme.textPrimary }]}>{selectedMonth}</Text>
            <MaterialIcons name="keyboard-arrow-down" size={18} color={theme.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.newCustomers, { backgroundColor: '#dcfce7' }]}>
            <MaterialIcons name="person-add" size={14} color="#16a34a" />
            <Text style={[styles.newCustText, { color: '#16a34a' }]}>320 new customers</Text>
          </TouchableOpacity>
        </View>

        {/* KPI Cards */}
        <View style={styles.kpiGrid}>
          {KPIS.map((kpi) => (
            <View key={kpi.label} style={[styles.kpiCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={[styles.kpiIconBox, { backgroundColor: kpi.color + '18' }]}>
                <MaterialIcons name={kpi.icon} size={18} color={kpi.color} />
              </View>
              <Text style={[styles.kpiValue, { color: theme.textPrimary }]}>{kpi.value}</Text>
              <Text style={[styles.kpiLabel, { color: theme.textSecondary }]}>{kpi.label}</Text>
              <View style={[styles.trendBadge, { backgroundColor: kpi.trendDown ? '#dc262618' : '#16a34a18' }]}>
                <MaterialIcons name={kpi.trendDown ? 'trending-down' : 'trending-up'} size={11} color={kpi.trendDown ? '#dc2626' : '#16a34a'} />
                <Text style={[styles.trendText, { color: kpi.trendDown ? '#dc2626' : '#16a34a' }]}>{kpi.trend}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Daily Sales Bar Chart */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Daily Sales (This Week)</Text>
        </View>
        <View style={[styles.chartCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.barChart}>
            {DAILY_SALES.map((d) => {
              const barH = Math.round((d.value / MAX_SALES) * 120);
              return (
                <View key={d.day} style={styles.barCol}>
                  <Text style={[styles.barValue, { color: theme.primary }]}>{d.value}k</Text>
                  <View style={[styles.barTrack, { backgroundColor: theme.inputBg }]}>
                    <View style={[styles.barFill, { height: barH, backgroundColor: theme.primary }]} />
                  </View>
                  <Text style={[styles.barDay, { color: theme.textSecondary }]}>{d.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Customer Split */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Customer Type</Text>
        </View>
        <View style={[styles.splitCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.splitBarContainer}>
            {CUSTOMER_SPLIT.map((seg) => (
              <View key={seg.label} style={[styles.splitSeg, { width: `${seg.pct}%`, backgroundColor: seg.color }]} />
            ))}
          </View>
          <View style={styles.splitLegend}>
            {CUSTOMER_SPLIT.map((seg) => (
              <View key={seg.label} style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: seg.color }]} />
                <Text style={[styles.legendText, { color: theme.textSecondary }]}>{seg.label}</Text>
                <Text style={[styles.legendPct, { color: theme.textPrimary }]}>{seg.pct}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Top Selling Items */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Top Selling Items</Text>
        </View>
        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          {TOP_ITEMS.map((item, idx) => (
            <View key={item.name} style={[styles.topItemRow, idx < TOP_ITEMS.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }]}>
              <View style={[styles.rankBadge, { backgroundColor: theme.primaryFaint }]}>
                <Text style={[styles.rankText, { color: theme.primary }]}>#{idx + 1}</Text>
              </View>
              <View style={styles.topItemInfo}>
                <Text style={[styles.topItemName, { color: theme.textPrimary }]}>{item.name}</Text>
                <View style={[styles.topItemBar, { backgroundColor: theme.inputBg }]}>
                  <View style={[styles.topItemFill, { width: `${item.pct}%`, backgroundColor: theme.primary }]} />
                </View>
              </View>
              <View style={styles.topItemMeta}>
                <Text style={[styles.topOrders, { color: theme.primary }]}>{item.orders}</Text>
                <Text style={[styles.topRevenue, { color: theme.textMuted }]}>{item.revenue}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Daily Table */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Daily Breakdown</Text>
        </View>
        <View style={[styles.tableCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={[styles.tableHeader, { borderBottomColor: theme.border }]}>
            {['Date', 'Orders', 'Sales', 'Delivery'].map((h) => (
              <Text key={h} style={[styles.tableHeaderText, { color: theme.textMuted }]}>{h}</Text>
            ))}
          </View>
          {DAILY_TABLE.map((row, idx) => (
            <View key={row.date} style={[styles.tableRow, idx < DAILY_TABLE.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }]}>
              <Text style={[styles.tableCell, { color: theme.textSecondary }]}>{row.date}</Text>
              <Text style={[styles.tableCell, { color: theme.textPrimary }]}>{row.orders}</Text>
              <Text style={[styles.tableCell, { color: theme.primary, fontWeight: '700' }]}>{row.sales}</Text>
              <Text style={[styles.tableCell, { color: theme.textSecondary }]}>{row.delivery}</Text>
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
  backBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 18, fontWeight: '800' },
  downloadBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  monthRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  monthChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12, borderWidth: 1 },
  monthText: { fontSize: 14, fontWeight: '700' },
  newCustomers: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  newCustText: { fontSize: 12, fontWeight: '700' },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 12, marginTop: 16 },
  kpiCard: { width: (width - 52) / 2, borderRadius: 16, borderWidth: 1, padding: 14, gap: 4 },
  kpiIconBox: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  kpiValue: { fontSize: 20, fontWeight: '900' },
  kpiLabel: { fontSize: 12, fontWeight: '500' },
  trendBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  trendText: { fontSize: 11, fontWeight: '700' },
  sectionHeader: { paddingHorizontal: 20, marginTop: 22, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '800' },
  chartCard: { marginHorizontal: 20, borderRadius: 16, borderWidth: 1, padding: 16 },
  barChart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 160 },
  barCol: { alignItems: 'center', gap: 6, flex: 1 },
  barValue: { fontSize: 10, fontWeight: '700' },
  barTrack: { width: 24, borderRadius: 6, height: 120, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 6 },
  barDay: { fontSize: 11, fontWeight: '600' },
  splitCard: { marginHorizontal: 20, borderRadius: 16, borderWidth: 1, padding: 16, gap: 14 },
  splitBarContainer: { flexDirection: 'row', height: 12, borderRadius: 6, overflow: 'hidden' },
  splitSeg: { height: '100%' },
  splitLegend: { flexDirection: 'row', gap: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 13, fontWeight: '500' },
  legendPct: { fontSize: 14, fontWeight: '800' },
  card: { marginHorizontal: 20, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  topItemRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
  rankBadge: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  rankText: { fontSize: 12, fontWeight: '800' },
  topItemInfo: { flex: 1, gap: 6 },
  topItemName: { fontSize: 13, fontWeight: '700' },
  topItemBar: { height: 5, borderRadius: 3, overflow: 'hidden' },
  topItemFill: { height: '100%', borderRadius: 3 },
  topItemMeta: { alignItems: 'flex-end', gap: 2 },
  topOrders: { fontSize: 14, fontWeight: '800' },
  topRevenue: { fontSize: 11, fontWeight: '500' },
  tableCard: { marginHorizontal: 20, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  tableHeader: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  tableHeaderText: { flex: 1, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  tableRow: { flexDirection: 'row', paddingHorizontal: 14, paddingVertical: 12, alignItems: 'center' },
  tableCell: { flex: 1, fontSize: 13, fontWeight: '500' },
});
