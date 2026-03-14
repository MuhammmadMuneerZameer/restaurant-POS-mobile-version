import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const MENU_CATEGORIES = ['All', 'Burgers', 'Pizza', 'Biryani', 'BBQ', 'Drinks', 'Desserts'];
const MENU_ITEMS = [
  { id: 1, name: 'Zinger Burger', category: 'Burgers', price: 'Rs. 850', rating: '4.8', emoji: '🍔', desc: 'Crispy fried chicken with jalapeños' },
  { id: 2, name: 'BBQ Chicken Pizza', category: 'Pizza', price: 'Rs. 1,150', rating: '4.7', emoji: '🍕', desc: 'Smoky BBQ base, grilled chicken' },
  { id: 3, name: 'Chicken Biryani', category: 'Biryani', price: 'Rs. 750', rating: '4.9', emoji: '🍛', desc: 'Aromatic basmati with whole spices' },
  { id: 4, name: 'BBQ Mix Platter', category: 'BBQ', price: 'Rs. 2,400', rating: '4.7', emoji: '🍗', desc: 'Seekh kebab, tikka, and malai boti' },
  { id: 5, name: 'Mango Shake', category: 'Drinks', price: 'Rs. 350', rating: '4.6', emoji: '🥭', desc: 'Fresh Chaunsa mango blend' },
  { id: 6, name: 'Gulab Jamun', category: 'Desserts', price: 'Rs. 250', rating: '4.8', emoji: '🍮', desc: 'Warm syrup-soaked milk dumplings' },
  { id: 7, name: 'Beef Burger', category: 'Burgers', price: 'Rs. 950', rating: '4.6', emoji: '🍔', desc: 'Double patty with cheese and pickles' },
  { id: 8, name: 'Mutton Biryani', category: 'Biryani', price: 'Rs. 950', rating: '4.8', emoji: '🍲', desc: 'Slow-cooked with dum technique' },
];

export default function MenuScreen({ navigation }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Menu</Text>
        <TouchableOpacity style={[styles.searchBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="search" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catBar}>
        {MENU_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setActiveCategory(cat)}
            style={[
              styles.catChip,
              {
                backgroundColor: activeCategory === cat ? theme.primary : theme.surface,
                borderColor: activeCategory === cat ? theme.primary : theme.border,
              },
            ]}
          >
            <Text style={[styles.catChipText, { color: activeCategory === cat ? '#fff' : theme.textSecondary }]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 80 }]}>
        {filtered.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
            activeOpacity={0.8}
          >
            <View style={styles.emojiBox}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <View style={styles.info}>
              <Text style={[styles.itemName, { color: theme.textPrimary }]}>{item.name}</Text>
              <Text style={[styles.itemDesc, { color: theme.textSecondary }]} numberOfLines={1}>{item.desc}</Text>
              <View style={styles.metaRow}>
                <Text style={[styles.price, { color: theme.primary }]}>{item.price}</Text>
                <View style={styles.ratingRow}>
                  <MaterialIcons name="star" size={13} color="#f59e0b" />
                  <Text style={[styles.rating, { color: theme.textSecondary }]}>{item.rating}</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={[styles.addBtn, { backgroundColor: theme.primary }]} onPress={() => navigation.navigate('Cart')}>
              <MaterialIcons name="add" size={20} color="#fff" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  title: { fontSize: 22, fontWeight: '800' },
  searchBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  catBar: { paddingHorizontal: 20, paddingVertical: 14, gap: 10 },
  catChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  catChipText: { fontSize: 13, fontWeight: '700' },
  list: { paddingHorizontal: 20, paddingTop: 4 },
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 12, gap: 14 },
  emojiBox: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#f1f5f9', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 28 },
  info: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '700', marginBottom: 3 },
  itemDesc: { fontSize: 12, fontWeight: '400', marginBottom: 6 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 14, fontWeight: '800' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  rating: { fontSize: 12, fontWeight: '600' },
  addBtn: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
});
