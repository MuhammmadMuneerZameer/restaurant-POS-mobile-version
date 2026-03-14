import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: 1, label: 'Burgers', icon: 'lunch-dining' },
  { id: 2, label: 'Pizza', icon: 'local-pizza' },
  { id: 3, label: 'Biryani', icon: 'rice-bowl' },
  { id: 4, label: 'Drinks', icon: 'local-drink' },
  { id: 5, label: 'Desserts', icon: 'icecream' },
  { id: 6, label: 'Salads', icon: 'eco' },
];

const FEATURED_ITEMS = [
  { id: 1, name: 'Zinger Burger', price: 'Rs. 850', rating: '4.8', tag: 'Bestseller', emoji: '🍔' },
  { id: 2, name: 'Chicken Karahi', price: 'Rs. 1,200', rating: '4.9', tag: 'Chef\'s Pick', emoji: '🍲' },
  { id: 3, name: 'BBQ Platter', price: 'Rs. 2,400', rating: '4.7', tag: 'Popular', emoji: '🍗' },
  { id: 4, name: 'Mango Shake', price: 'Rs. 350', rating: '4.6', tag: 'Seasonal', emoji: '🥭' },
];

const RECENT_ORDERS = [
  { id: '#ORD-1021', items: 'Zinger Burger × 2', time: 'Today, 12:45 PM', status: 'Delivered', color: '#16a34a' },
  { id: '#ORD-1018', items: 'Chicken Karahi, Naan × 3', time: 'Yesterday', status: 'Completed', color: '#2563eb' },
];

export default function CustomerHomeScreen({ navigation }) {
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.surface,
            paddingTop: insets.top + 8,
            borderBottomColor: theme.border,
          },
        ]}
      >
        <View>
          <Text style={[styles.headerGreeting, { color: theme.textSecondary }]}>
            Good afternoon 👋
          </Text>
          <Text style={[styles.headerName, { color: theme.textPrimary }]}>
            {user?.name ?? 'Guest'}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: theme.inputBg }]}
            activeOpacity={0.7}
          >
            <MaterialIcons name="notifications-none" size={22} color={theme.textSecondary} />
            <View style={[styles.notifDot, { backgroundColor: theme.primary }]} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            style={[styles.iconBtn, { backgroundColor: theme.inputBg }]}
            activeOpacity={0.7}
          >
            <MaterialIcons name="shopping-cart" size={22} color={theme.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={logout}
            style={[styles.iconBtn, { backgroundColor: theme.inputBg }]}
            activeOpacity={0.7}
          >
            <MaterialIcons name="logout" size={20} color={theme.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
      >
        {/* Promo Banner */}
        <LinearGradient
          colors={[theme.gradientStart, theme.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.promoBanner}
        >
          <View style={styles.promoContent}>
            <View style={[styles.promoBadge, { backgroundColor: '#ffffff30' }]}>
              <Text style={styles.promoBadgeText}>Limited Time</Text>
            </View>
            <Text style={styles.promoTitle}>50% OFF</Text>
            <Text style={styles.promoSub}>On your first 3 orders</Text>
            <TouchableOpacity style={styles.promoBtn} activeOpacity={0.85} onPress={() => navigation.navigate('Cart')}>
              <Text style={[styles.promoBtnText, { color: theme.primary }]}>Order Now</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.promoEmoji}>🍽️</Text>
        </LinearGradient>

        {/* Search Bar */}
        <View style={styles.sectionPad}>
          <TouchableOpacity
            style={[styles.searchBar, { backgroundColor: theme.surface, borderColor: theme.border }]}
            activeOpacity={0.8}
          >
            <MaterialIcons name="search" size={20} color={theme.textMuted} />
            <Text style={[styles.searchPlaceholder, { color: theme.textMuted }]}>
              Search dishes or cuisines…
            </Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Categories</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: theme.primary }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catScroll}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.catItem} activeOpacity={0.75}>
              <View style={[styles.catIconBox, { backgroundColor: theme.primaryFaint }]}>
                <MaterialIcons name={cat.icon} size={26} color={theme.primary} />
              </View>
              <Text style={[styles.catLabel, { color: theme.textSecondary }]}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Items */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Featured</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: theme.primary }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.featuredGrid}>
          {FEATURED_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.featuredCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
              activeOpacity={0.8}
            >
              <View style={styles.featuredEmojiBox}>
                <Text style={styles.featuredEmoji}>{item.emoji}</Text>
              </View>
              <View style={[styles.featuredTagBadge, { backgroundColor: theme.primaryFaint }]}>
                <Text style={[styles.featuredTagText, { color: theme.primary }]}>{item.tag}</Text>
              </View>
              <Text style={[styles.featuredName, { color: theme.textPrimary }]}>{item.name}</Text>
              <View style={styles.featuredMeta}>
                <Text style={[styles.featuredPrice, { color: theme.primary }]}>{item.price}</Text>
                <View style={styles.ratingRow}>
                  <MaterialIcons name="star" size={13} color="#f59e0b" />
                  <Text style={[styles.ratingText, { color: theme.textSecondary }]}>{item.rating}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.addBtn, { backgroundColor: theme.primary }]}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('Cart')}
              >
                <MaterialIcons name="add" size={18} color="#fff" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Reserve a Table */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Reservation')}
          activeOpacity={0.85}
          style={styles.sectionPad}
        >
          <View style={[styles.reserveBanner, { backgroundColor: theme.primaryFaint, borderColor: theme.primary + '40' }]}>
            <MaterialIcons name="event-seat" size={26} color={theme.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.reserveTitle, { color: theme.textPrimary }]}>Reserve a Table</Text>
              <Text style={[styles.reserveSub, { color: theme.textSecondary }]}>Book your spot in advance</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={theme.primary} />
          </View>
        </TouchableOpacity>

        {/* Recent Orders */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Recent Orders</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: theme.primary }]}>History</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.sectionPad}>
          {RECENT_ORDERS.map((order) => (
            <TouchableOpacity
              key={order.id}
              style={[styles.orderCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
              activeOpacity={0.8}
            >
              <View style={[styles.orderIconBox, { backgroundColor: order.color + '18' }]}>
                <MaterialIcons name="receipt-long" size={22} color={order.color} />
              </View>
              <View style={styles.orderInfo}>
                <Text style={[styles.orderId, { color: theme.textPrimary }]}>{order.id}</Text>
                <Text style={[styles.orderItems, { color: theme.textSecondary }]} numberOfLines={1}>
                  {order.items}
                </Text>
                <Text style={[styles.orderTime, { color: theme.textMuted }]}>{order.time}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: order.color + '18' }]}>
                <Text style={[styles.statusText, { color: order.color }]}>{order.status}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerGreeting: { fontSize: 12, fontWeight: '500', marginBottom: 2 },
  headerName: { fontSize: 20, fontWeight: '800' },
  headerActions: { flexDirection: 'row', gap: 10 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  promoBanner: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  promoContent: { flex: 1 },
  promoBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  promoBadgeText: { color: '#fff', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  promoTitle: { color: '#fff', fontSize: 32, fontWeight: '900', lineHeight: 36 },
  promoSub: { color: '#ffffffcc', fontSize: 13, fontWeight: '500', marginBottom: 14 },
  promoBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  promoBtnText: { fontSize: 13, fontWeight: '700' },
  promoEmoji: { fontSize: 52, marginLeft: 10 },
  sectionPad: { paddingHorizontal: 20 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 14,
    borderWidth: 1,
    height: 48,
    paddingHorizontal: 14,
    marginTop: 16,
  },
  searchPlaceholder: { fontSize: 14, fontWeight: '400' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  seeAll: { fontSize: 13, fontWeight: '600' },
  catScroll: { paddingHorizontal: 20, gap: 14 },
  catItem: { alignItems: 'center', gap: 8 },
  catIconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catLabel: { fontSize: 12, fontWeight: '600' },
  featuredGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 14,
  },
  featuredCard: {
    width: (width - 54) / 2,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    overflow: 'hidden',
  },
  featuredEmojiBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  featuredEmoji: { fontSize: 28 },
  featuredTagBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  featuredTagText: { fontSize: 10, fontWeight: '700' },
  featuredName: { fontSize: 14, fontWeight: '700', marginBottom: 6 },
  featuredMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  featuredPrice: { fontSize: 13, fontWeight: '800' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontSize: 12, fontWeight: '600' },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    gap: 12,
  },
  orderIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderInfo: { flex: 1 },
  orderId: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  orderItems: { fontSize: 12, fontWeight: '500', marginBottom: 2 },
  orderTime: { fontSize: 11, fontWeight: '400' },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: { fontSize: 12, fontWeight: '700' },
  reserveBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginTop: 24,
  },
  reserveTitle: { fontSize: 15, fontWeight: '800', marginBottom: 2 },
  reserveSub: { fontSize: 12, fontWeight: '500' },
});
