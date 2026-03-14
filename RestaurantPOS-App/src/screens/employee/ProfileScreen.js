import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function EmployeeProfileScreen() {
  const { theme, toggleColorScheme, colorScheme } = useTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.root, { backgroundColor: theme.background }]} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>
      <LinearGradient colors={[theme.gradientStart, theme.gradientEnd]} style={[styles.banner, { paddingTop: insets.top + 20 }]}>
        <View style={styles.avatarRing}>
          <View style={[styles.avatar, { backgroundColor: theme.primaryDark }]}>
            <Text style={styles.avatarText}>{user?.name?.[0] ?? 'S'}</Text>
          </View>
        </View>
        <Text style={styles.name}>{user?.name ?? 'Staff Member'}</Text>
        <Text style={styles.role}>{user?.jobTitle ?? 'Staff'}</Text>
        <View style={styles.idBadge}>
          <MaterialIcons name="badge" size={13} color="#ffffffcc" />
          <Text style={styles.idText}>ID: {user?.id ?? 'EMP-042'}</Text>
        </View>
      </LinearGradient>

      <View style={[styles.infoCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        {[
          { icon: 'schedule', label: 'Shift', value: user?.shift ?? 'Morning  08:00 – 16:00' },
          { icon: 'work', label: 'Role', value: user?.jobTitle ?? 'Staff' },
          { icon: 'calendar-today', label: 'Joined', value: 'January 2024' },
        ].map((item, idx, arr) => (
          <View key={item.label} style={[styles.infoRow, idx < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }]}>
            <View style={[styles.infoIcon, { backgroundColor: theme.primaryFaint }]}>
              <MaterialIcons name={item.icon} size={18} color={theme.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: theme.textMuted }]}>{item.label}</Text>
              <Text style={[styles.infoValue, { color: theme.textPrimary }]}>{item.value}</Text>
            </View>
          </View>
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

      <View style={[styles.secBadge, { backgroundColor: '#dcfce7' }]}>
        <MaterialIcons name="verified-user" size={14} color="#16a34a" />
        <Text style={[styles.secText, { color: '#16a34a' }]}>AES-256 Encrypted · Access is logged</Text>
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
  idBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#ffffff25', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  idText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  infoCard: { marginHorizontal: 20, marginTop: 20, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  infoRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  infoIcon: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 2 },
  infoValue: { fontSize: 15, fontWeight: '600' },
  card: { marginHorizontal: 20, marginTop: 16, borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  menuIconBox: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  secBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, marginHorizontal: 20, marginTop: 16, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  secText: { fontSize: 12, fontWeight: '600' },
});
