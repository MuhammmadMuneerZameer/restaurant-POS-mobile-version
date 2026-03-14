import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const INITIAL_CART = [
  { id: 1, name: 'Zinger Burger', price: 850, qty: 2, emoji: '🍔' },
  { id: 2, name: 'Mango Shake', price: 350, qty: 1, emoji: '🥭' },
  { id: 3, name: 'Fries (Large)', price: 300, qty: 2, emoji: '🍟' },
];

const ORDER_MODES = [
  { key: 'delivery', label: 'Delivery', icon: 'delivery-dining' },
  { key: 'takeaway', label: 'Takeaway', icon: 'shopping-bag' },
  { key: 'dine_in', label: 'Dine-in', icon: 'restaurant' },
];

export default function CartScreen({ navigation }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [cart, setCart] = useState(INITIAL_CART);
  const [orderMode, setOrderMode] = useState('delivery');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => item.id === id ? { ...item, qty: item.qty + delta } : item)
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = orderMode === 'delivery' ? 150 : 0;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + deliveryFee - discount;

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'GUSTO10') {
      setPromoApplied(true);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="arrow-back" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>My Cart</Text>
        <View style={[styles.countBadge, { backgroundColor: theme.primaryFaint }]}>
          <Text style={[styles.countText, { color: theme.primary }]}>{cart.length} items</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 180 }}>

        {/* Order Mode */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Order Type</Text>
          <View style={styles.modeRow}>
            {ORDER_MODES.map((mode) => (
              <TouchableOpacity
                key={mode.key}
                onPress={() => setOrderMode(mode.key)}
                style={[
                  styles.modeBtn,
                  {
                    backgroundColor: orderMode === mode.key ? theme.primary : theme.surface,
                    borderColor: orderMode === mode.key ? theme.primary : theme.border,
                  },
                ]}
                activeOpacity={0.8}
              >
                <MaterialIcons name={mode.icon} size={18} color={orderMode === mode.key ? '#fff' : theme.textSecondary} />
                <Text style={[styles.modeBtnText, { color: orderMode === mode.key ? '#fff' : theme.textSecondary }]}>
                  {mode.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Cart Items */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Items</Text>
          {cart.length === 0 ? (
            <View style={[styles.emptyCart, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Text style={styles.emptyEmoji}>🛒</Text>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>Your cart is empty</Text>
            </View>
          ) : (
            cart.map((item) => (
              <View key={item.id} style={[styles.cartItem, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.itemEmoji}>
                  <Text style={styles.emoji}>{item.emoji}</Text>
                </View>
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, { color: theme.textPrimary }]}>{item.name}</Text>
                  <Text style={[styles.itemPrice, { color: theme.primary }]}>Rs. {(item.price * item.qty).toLocaleString()}</Text>
                </View>
                <View style={styles.qtyRow}>
                  <TouchableOpacity onPress={() => updateQty(item.id, -1)} style={[styles.qtyBtn, { backgroundColor: theme.inputBg }]}>
                    <MaterialIcons name="remove" size={16} color={theme.textSecondary} />
                  </TouchableOpacity>
                  <Text style={[styles.qtyText, { color: theme.textPrimary }]}>{item.qty}</Text>
                  <TouchableOpacity onPress={() => updateQty(item.id, 1)} style={[styles.qtyBtn, { backgroundColor: theme.primary }]}>
                    <MaterialIcons name="add" size={16} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Promo Code */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Promo Code</Text>
          <View style={[styles.promoRow, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <MaterialIcons name="local-offer" size={18} color={theme.textMuted} style={{ marginLeft: 14 }} />
            <TextInput
              style={[styles.promoInput, { color: theme.textPrimary }]}
              placeholder='Try "GUSTO10"'
              placeholderTextColor={theme.textMuted}
              value={promoCode}
              onChangeText={setPromoCode}
              autoCapitalize="characters"
            />
            <TouchableOpacity
              onPress={applyPromo}
              style={[styles.applyBtn, { backgroundColor: promoApplied ? '#16a34a' : theme.primary }]}
            >
              <Text style={styles.applyBtnText}>{promoApplied ? 'Applied!' : 'Apply'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Summary</Text>
          <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            {[
              { label: 'Subtotal', value: `Rs. ${subtotal.toLocaleString()}` },
              { label: 'Delivery Fee', value: deliveryFee > 0 ? `Rs. ${deliveryFee}` : 'Free', color: '#16a34a' },
              ...(promoApplied ? [{ label: 'Discount (10%)', value: `- Rs. ${discount}`, color: '#16a34a' }] : []),
            ].map((row) => (
              <View key={row.label} style={[styles.summaryRow, { borderBottomColor: theme.border }]}>
                <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>{row.label}</Text>
                <Text style={[styles.summaryValue, { color: row.color || theme.textPrimary }]}>{row.value}</Text>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: theme.textPrimary }]}>Total</Text>
              <Text style={[styles.totalValue, { color: theme.primary }]}>Rs. {total.toLocaleString()}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 12, backgroundColor: theme.surface, borderTopColor: theme.border }]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('OrderConfirmation', { total, orderMode })}
          activeOpacity={0.85}
          style={styles.placeOrderWrapper}
        >
          <LinearGradient
            colors={[theme.gradientStart, theme.gradientEnd]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.placeOrderBtn}
          >
            <Text style={styles.placeOrderText}>Place Order</Text>
            <Text style={styles.placeOrderTotal}>Rs. {total.toLocaleString()}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  backBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, fontSize: 20, fontWeight: '800' },
  countBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10 },
  countText: { fontSize: 13, fontWeight: '700' },
  section: { paddingHorizontal: 20, marginTop: 20 },
  sectionTitle: { fontSize: 15, fontWeight: '800', marginBottom: 12 },
  modeRow: { flexDirection: 'row', gap: 10 },
  modeBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12, borderRadius: 14, borderWidth: 1.5 },
  modeBtnText: { fontSize: 13, fontWeight: '700' },
  emptyCart: { borderRadius: 16, borderWidth: 1, alignItems: 'center', padding: 32 },
  emptyEmoji: { fontSize: 40, marginBottom: 8 },
  emptyText: { fontSize: 15, fontWeight: '500' },
  cartItem: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 10, gap: 12 },
  itemEmoji: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 26 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  itemPrice: { fontSize: 14, fontWeight: '800' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 15, fontWeight: '800', minWidth: 20, textAlign: 'center' },
  promoRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1.5, height: 52, gap: 8 },
  promoInput: { flex: 1, fontSize: 14, fontWeight: '600', height: '100%' },
  applyBtn: { height: '100%', paddingHorizontal: 18, justifyContent: 'center', borderRadius: 12, margin: 4 },
  applyBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  summaryCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  summaryLabel: { fontSize: 14, fontWeight: '500' },
  summaryValue: { fontSize: 14, fontWeight: '600' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  totalLabel: { fontSize: 16, fontWeight: '800' },
  totalValue: { fontSize: 18, fontWeight: '900' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1 },
  placeOrderWrapper: { borderRadius: 16, overflow: 'hidden' },
  placeOrderBtn: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 56, paddingHorizontal: 22 },
  placeOrderText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  placeOrderTotal: { color: '#ffffffcc', fontSize: 15, fontWeight: '700' },
});
