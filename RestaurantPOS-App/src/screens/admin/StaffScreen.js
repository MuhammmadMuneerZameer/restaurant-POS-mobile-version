import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const ROLE_COLORS = {
  Manager: '#7c3aed',
  Chef: '#d97706',
  Server: '#2563eb',
  Delivery: '#16a34a',
  Cashier: '#0891b2',
};

const STAFF = [
  { id: 'EMP-001', name: 'Hassan Raza', role: 'Chef', status: 'Active', shift: 'Morning', login: '2h ago' },
  { id: 'EMP-002', name: 'Sara Malik', role: 'Server', status: 'Active', shift: 'Morning', login: '3h ago' },
  { id: 'EMP-003', name: 'Usman Ali', role: 'Delivery', status: 'Active', shift: 'Afternoon', login: '1h ago' },
  { id: 'EMP-004', name: 'Aisha Noor', role: 'Cashier', status: 'Active', shift: 'Morning', login: '4h ago' },
  { id: 'EMP-005', name: 'Tariq Khan', role: 'Chef', status: 'Inactive', shift: 'Evening', login: '2 days ago' },
  { id: 'EMP-006', name: 'Bilal Ahmed', role: 'Manager', status: 'Active', shift: 'Morning', login: '30m ago' },
  { id: 'EMP-007', name: 'Fatima Sheikh', role: 'Server', status: 'Active', shift: 'Afternoon', login: '5h ago' },
  { id: 'EMP-008', name: 'Kamran Butt', role: 'Delivery', status: 'Inactive', shift: 'Evening', login: '1 day ago' },
];

const KPIS = [
  { label: 'Total Staff', value: '24', icon: 'people', color: '#7c3aed' },
  { label: 'Active Now', value: '18', icon: 'person', color: '#16a34a' },
  { label: 'Kitchen', value: '9', icon: 'restaurant', color: '#d97706' },
  { label: 'Delivery', value: '6', icon: 'delivery-dining', color: '#2563eb' },
];

export default function StaffScreen({ navigation }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? STAFF : STAFF.filter((s) => s.role === filter || s.status === filter);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="arrow-back" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Staff Management</Text>
        <TouchableOpacity style={[styles.addBtn, { backgroundColor: theme.primary }]}>
          <MaterialIcons name="person-add" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>

        {/* KPI Cards */}
        <View style={styles.kpiRow}>
          {KPIS.map((kpi) => (
            <View key={kpi.label} style={[styles.kpiCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={[styles.kpiIcon, { backgroundColor: kpi.color + '18' }]}>
                <MaterialIcons name={kpi.icon} size={18} color={kpi.color} />
              </View>
              <Text style={[styles.kpiValue, { color: theme.textPrimary }]}>{kpi.value}</Text>
              <Text style={[styles.kpiLabel, { color: theme.textSecondary }]}>{kpi.label}</Text>
            </View>
          ))}
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterBar}>
          {['All', 'Active', 'Inactive', 'Chef', 'Server', 'Delivery', 'Manager'].map((f) => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.chip, { backgroundColor: filter === f ? theme.primary : theme.surface, borderColor: filter === f ? theme.primary : theme.border }]}
            >
              <Text style={[styles.chipText, { color: filter === f ? '#fff' : theme.textSecondary }]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Staff List */}
        <View style={styles.pad}>
          {filtered.map((staff) => {
            const roleColor = ROLE_COLORS[staff.role] ?? '#64748b';
            const isActive = staff.status === 'Active';
            return (
              <TouchableOpacity
                key={staff.id}
                style={[styles.staffCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
                activeOpacity={0.8}
              >
                <View style={[styles.avatar, { backgroundColor: roleColor + '22' }]}>
                  <Text style={[styles.avatarText, { color: roleColor }]}>{staff.name[0]}</Text>
                </View>
                <View style={styles.staffInfo}>
                  <Text style={[styles.staffName, { color: theme.textPrimary }]}>{staff.name}</Text>
                  <Text style={[styles.staffId, { color: theme.textMuted }]}>{staff.id} · {staff.shift} Shift</Text>
                  <Text style={[styles.staffLogin, { color: theme.textMuted }]}>Last seen: {staff.login}</Text>
                </View>
                <View style={styles.staffRight}>
                  <View style={[styles.roleBadge, { backgroundColor: roleColor + '18' }]}>
                    <Text style={[styles.roleText, { color: roleColor }]}>{staff.role}</Text>
                  </View>
                  <View style={styles.statusRow}>
                    <View style={[styles.statusDot, { backgroundColor: isActive ? '#16a34a' : '#94a3b8' }]} />
                    <Text style={[styles.statusText, { color: isActive ? '#16a34a' : theme.textMuted }]}>{staff.status}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  backBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 20, fontWeight: '800' },
  addBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  kpiRow: { flexDirection: 'row', paddingHorizontal: 20, paddingTop: 20, gap: 10 },
  kpiCard: { flex: 1, borderRadius: 14, borderWidth: 1, padding: 12, alignItems: 'center', gap: 4 },
  kpiIcon: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  kpiValue: { fontSize: 18, fontWeight: '900' },
  kpiLabel: { fontSize: 10, fontWeight: '600', textAlign: 'center' },
  filterBar: { paddingHorizontal: 20, paddingVertical: 14, gap: 10 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1.5 },
  chipText: { fontSize: 12, fontWeight: '700' },
  pad: { paddingHorizontal: 20 },
  staffCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 10, gap: 12 },
  avatar: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 18, fontWeight: '800' },
  staffInfo: { flex: 1 },
  staffName: { fontSize: 15, fontWeight: '700', marginBottom: 2 },
  staffId: { fontSize: 11, fontWeight: '500', marginBottom: 1 },
  staffLogin: { fontSize: 11, fontWeight: '400' },
  staffRight: { alignItems: 'flex-end', gap: 6 },
  roleBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 },
  roleText: { fontSize: 11, fontWeight: '700' },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  statusDot: { width: 7, height: 7, borderRadius: 3.5 },
  statusText: { fontSize: 11, fontWeight: '600' },
});
