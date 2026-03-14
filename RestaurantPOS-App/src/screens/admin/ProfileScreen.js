import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const QUICK_ACTIONS = [
  { icon: 'restaurant-menu', label: 'Menu Mgmt', color: '#2563eb' },
  { icon: 'inventory-2', label: 'Inventory', color: '#16a34a' },
  { icon: 'people', label: 'Staff', color: '#d97706' },
  { icon: 'bar-chart', label: 'Reports', color: '#7c3aed' },
];

const SETTINGS = [
  { icon: 'store', label: 'Restaurant Profile', color: '#2563eb' },
  { icon: 'local-offer', label: 'Deals & Discounts', color: '#16a34a' },
  { icon: 'notifications-none', label: 'Notifications', color: '#d97706' },
  { icon: 'security', label: 'Security & Access', color: '#7c3aed' },
  { icon: 'help-outline', label: 'Help & Support', color: '#64748b' },
];

export default function AdminProfileScreen({ navigation }) {
  const { theme, toggleColorScheme, colorScheme } = useTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.root, { backgroundColor: theme.background }]} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>
      <LinearGradient colors={[theme.gradientStart, theme.gradientEnd]} style={[styles.banner, { paddingTop: insets.top + 20 }]}>
        <View style={styles.avatarRing}>
          <View style={[styles.avatar, { backgroundColor: theme.primaryDark }]}>
            <Text style={styles.avatarText}>{user?.name?.[0] ?? 'A'}</Text>
          </View>
        </View>
        <Text style={styles.name}>{user?.name ?? 'Admin'}</Text>
        <Text style={styles.role}>{user?.title ?? 'Store Manager'}</Text>
        <View style={styles.badge}>
          <MaterialIcons name="admin_panel_settings" size={13} color="#ffffffcc" />
          <Text style={styles.badgeText}>Full Admin Access</Text>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.qaGrid}>
        {QUICK_ACTIONS.map((qa) => (
          <TouchableOpacity
            key={qa.label}
            style={[styles.qaCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
            activeOpacity={0.8}
            onPress={() => {
              if (qa.label === 'Staff') navigation.navigate('Staff');
              else if (qa.label === 'Reports') navigation.navigate('Reports');
            }}
          >
            <View style={[styles.qaIconBox, { backgroundColor: qa.color + '18' }]}>
              <MaterialIcons name={qa.icon} size={22} color={qa.color} />
            </View>
            <Text style={[styles.qaLabel, { color: theme.textSecondary }]}>{qa.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Settings */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        {SETTINGS.map((item, idx) => (
          <TouchableOpacity key={item.label} style={[styles.menuRow, idx < SETTINGS.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }]} activeOpacity={0.7}>
            <View style={[styles.menuIconBox, { backgroundColor: item.color + '18' }]}>
              <MaterialIcons name={item.icon} size={20} color={item.color} />
            </View>
            <Text style={[styles.menuLabel, { color: theme.textPrimary }]}>{item.label}</Text>
            <MaterialIcons name="chevron-right" size={20} color={theme.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <TouchableOpacity style={[styles.menuRow, { borderBottomWidth: 1, borderBottomColor: theme.border }]} onPress={toggleColorScheme} activeOpacity={0.7}>
          <View style={[styles.menuIconBox, { backgroundColor: '#64748b18' }]}>
            <MaterialIcons name={colorScheme === 'dark' ? 'light-mode' : 'dark-mode'} size={20} color="#64748b" />
          </View>
          <Text style={[styles.menuLabel, { color: theme.textPrimary }]}>{colorScheme === 'dark' ? 'Light Mode' : 'Dark Mode'}</Text>
          <MaterialIcons name="chevron-right" size={20} color={theme.textMuted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={logout} activeOpacity={0.7}>
          <View style={[styles.menuIconBox, { backgroundColor: '#dc262618' }]}>
            <MaterialIcons name="logout" size={20} color="#dc2626" />
          </View>
          <Text style={[styles.menuLabel, { color: '#dc2626' }]}>Sign Out</Text>
          <MaterialIcons name="chevron-right" size={20} color={theme.textMuted} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  banner: { alignItems: 'center', paddingBottom: 28, paddingHorizontal: 20 },
  avatarRing: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: '#ffffff60', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatar: { width: 78, height: 78, borderRadius: 39, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: '800' },
  name: { color: '#fff', fontSize: 22, fontWeight: '800', marginBottom: 4 },
  role: { color: '#ffffffcc', fontSize: 14, fontWeight: '600', marginBottom: 10 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#ffffff25', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  qaGrid: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginTop: 20 },
  qaCard: { flex: 1, borderRadius: 14, borderWidth: 1, alignItems: 'center', paddingVertical: 14, gap: 8 },
  qaIconBox: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  qaLabel: { fontSize: 11, fontWeight: '700', textAlign: 'center' },
  card: { marginHorizontal: 20, marginTop: 16, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  menuIconBox: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
});
