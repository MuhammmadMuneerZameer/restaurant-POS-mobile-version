import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const MENU_ITEMS = [
  { icon: 'location-on', label: 'Saved Addresses', color: '#2563eb' },
  { icon: 'payment', label: 'Payment Methods', color: '#16a34a' },
  { icon: 'notifications-none', label: 'Notifications', color: '#d97706' },
  { icon: 'help-outline', label: 'Help & Support', color: '#7c3aed' },
  { icon: 'info-outline', label: 'About', color: '#64748b' },
];

export default function ProfileScreen() {
  const { theme, toggleColorScheme, colorScheme } = useTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.root, { backgroundColor: theme.background }]} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>
      <LinearGradient colors={[theme.gradientStart, theme.gradientEnd]} style={[styles.banner, { paddingTop: insets.top + 20 }]}>
        <View style={styles.avatarRing}>
          <View style={[styles.avatar, { backgroundColor: theme.primaryDark }]}>
            <Text style={styles.avatarText}>{user?.name?.[0] ?? 'G'}</Text>
          </View>
        </View>
        <Text style={styles.name}>{user?.name ?? 'Guest'}</Text>
        <Text style={styles.email}>{user?.email ?? ''}</Text>
        <View style={styles.memberBadge}>
          <MaterialIcons name="star" size={13} color="#fbbf24" />
          <Text style={styles.memberText}>Premium Member · Since {user?.memberSince ?? '2024'}</Text>
        </View>
      </LinearGradient>

      <View style={styles.statsRow}>
        {[{ label: 'Orders', val: '24' }, { label: 'Reviews', val: '8' }, { label: 'Points', val: '1,240' }].map((s) => (
          <View key={s.label} style={[styles.statBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Text style={[styles.statVal, { color: theme.primary }]}>{s.val}</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        {MENU_ITEMS.map((item, idx) => (
          <TouchableOpacity key={item.label} style={[styles.menuRow, idx < MENU_ITEMS.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }]} activeOpacity={0.7}>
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
  email: { color: '#ffffffcc', fontSize: 13, fontWeight: '500', marginBottom: 10 },
  memberBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#ffffff25', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  memberText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 12, marginHorizontal: 20, marginTop: 20, marginBottom: 4 },
  statBox: { flex: 1, borderRadius: 14, borderWidth: 1, alignItems: 'center', paddingVertical: 14 },
  statVal: { fontSize: 20, fontWeight: '800', marginBottom: 2 },
  statLabel: { fontSize: 12, fontWeight: '500' },
  card: { marginHorizontal: 20, marginTop: 16, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  menuIconBox: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
});
