import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const ORDER_MODE_LABELS = {
  delivery: { label: 'Delivery', time: '30–40 min', icon: 'delivery-dining' },
  takeaway: { label: 'Takeaway', time: '15–20 min', icon: 'shopping-bag' },
  dine_in:  { label: 'Dine-in',  time: '10–15 min', icon: 'restaurant' },
};

export default function OrderConfirmationScreen({ navigation, route }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { total = 0, orderMode = 'delivery' } = route?.params ?? {};
  const mode = ORDER_MODE_LABELS[orderMode] ?? ORDER_MODE_LABELS.delivery;
  const orderId = '#ORD-' + Math.floor(1000 + Math.random() * 9000);

  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 6,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View style={{ paddingTop: insets.top + 16, paddingHorizontal: 20, alignItems: 'flex-end' }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('HomeTab')}
          style={[styles.closeBtn, { backgroundColor: theme.surface }]}
        >
          <MaterialIcons name="close" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Animated checkmark */}
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <LinearGradient
            colors={['#16a34a', '#22c55e']}
            style={styles.successCircle}
          >
            <MaterialIcons name="check" size={52} color="#fff" />
          </LinearGradient>
        </Animated.View>

        <Text style={[styles.title, { color: theme.textPrimary }]}>Order Placed!</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Your order has been confirmed and is being prepared.
        </Text>

        {/* Order details card */}
        <View style={[styles.detailCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Order ID</Text>
            <Text style={[styles.detailValue, { color: theme.primary }]}>{orderId}</Text>
          </View>
          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Order Type</Text>
            <View style={styles.modeChip}>
              <MaterialIcons name={mode.icon} size={14} color={theme.primary} />
              <Text style={[styles.detailValue, { color: theme.textPrimary }]}>{mode.label}</Text>
            </View>
          </View>
          <View style={[styles.detailRow, { borderBottomColor: theme.border }]}>
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Est. Time</Text>
            <Text style={[styles.detailValue, { color: theme.textPrimary }]}>{mode.time}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Total Paid</Text>
            <Text style={[styles.detailValue, { color: theme.primary, fontSize: 17, fontWeight: '900' }]}>
              Rs. {total.toLocaleString()}
            </Text>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={[styles.bottomActions, { paddingBottom: insets.bottom + 20, paddingHorizontal: 20 }]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('OrderTracking', { orderId, mode })}
          style={styles.trackBtnWrapper}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={[theme.gradientStart, theme.gradientEnd]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.trackBtn}
          >
            <MaterialIcons name="my-location" size={20} color="#fff" />
            <Text style={styles.trackBtnText}>Track Order</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('HomeTab')}
          style={[styles.homeBtn, { borderColor: theme.border, backgroundColor: theme.surface }]}
          activeOpacity={0.8}
        >
          <Text style={[styles.homeBtnText, { color: theme.textSecondary }]}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  closeBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, gap: 20 },
  successCircle: { width: 110, height: 110, borderRadius: 55, alignItems: 'center', justifyContent: 'center', marginBottom: 8, shadowColor: '#16a34a', shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 10 },
  title: { fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  subtitle: { fontSize: 15, fontWeight: '500', textAlign: 'center', lineHeight: 22 },
  detailCard: { width: '100%', borderRadius: 18, borderWidth: 1, overflow: 'hidden' },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 14, borderBottomWidth: 1 },
  detailLabel: { fontSize: 14, fontWeight: '500' },
  detailValue: { fontSize: 15, fontWeight: '700' },
  modeChip: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  bottomActions: { gap: 12 },
  trackBtnWrapper: { borderRadius: 16, overflow: 'hidden' },
  trackBtn: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  trackBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  homeBtn: { height: 50, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  homeBtnText: { fontSize: 15, fontWeight: '700' },
});
