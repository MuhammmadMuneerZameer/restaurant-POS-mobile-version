import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const STEPS = [
  { key: 'placed',    label: 'Order Placed',      icon: 'receipt-long' },
  { key: 'confirmed', label: 'Confirmed',          icon: 'check-circle' },
  { key: 'preparing', label: 'Preparing',          icon: 'restaurant' },
  { key: 'on_way',    label: 'Out for Delivery',   icon: 'delivery-dining' },
  { key: 'delivered', label: 'Delivered',          icon: 'home' },
];

export default function OrderTrackingScreen({ navigation, route }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { orderId = '#ORD-1029', mode } = route?.params ?? {};
  const [currentStep, setCurrentStep] = useState(2); // "Preparing" is active
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Pulsing animation on the active step
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.15, duration: 700, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  const progressPct = Math.round((currentStep / (STEPS.length - 1)) * 100);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface, paddingTop: insets.top + 8, borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="arrow-back" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>Track Order</Text>
          <Text style={[styles.headerSub, { color: theme.primary }]}>{orderId}</Text>
        </View>
        <TouchableOpacity style={[styles.helpBtn, { backgroundColor: theme.inputBg }]}>
          <MaterialIcons name="headset-mic" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* ETA Banner */}
      <LinearGradient
        colors={[theme.gradientStart, theme.gradientEnd]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.etaBanner}
      >
        <View>
          <Text style={styles.etaLabel}>Estimated Arrival</Text>
          <Text style={styles.etaTime}>25–35 min</Text>
          <Text style={styles.etaStatus}>{STEPS[currentStep].label}…</Text>
        </View>
        <Text style={styles.etaEmoji}>🛵</Text>
      </LinearGradient>

      {/* Progress Bar */}
      <View style={[styles.progressSection, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.progressLabelRow}>
          <Text style={[styles.progressLabel, { color: theme.textSecondary }]}>Progress</Text>
          <Text style={[styles.progressPct, { color: theme.primary }]}>{progressPct}%</Text>
        </View>
        <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
          <LinearGradient
            colors={[theme.gradientStart, theme.gradientEnd]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={[styles.progressFill, { width: `${progressPct}%` }]}
          />
        </View>
      </View>

      {/* Step Timeline */}
      <View style={[styles.timelineCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        {STEPS.map((step, idx) => {
          const isDone = idx < currentStep;
          const isActive = idx === currentStep;
          const isPending = idx > currentStep;

          return (
            <View key={step.key} style={styles.stepRow}>
              {/* Connector line */}
              <View style={styles.stepLeft}>
                <Animated.View
                  style={[
                    styles.stepIcon,
                    {
                      backgroundColor: isDone
                        ? '#16a34a'
                        : isActive
                        ? theme.primary
                        : theme.inputBg,
                      transform: isActive ? [{ scale: pulseAnim }] : [],
                    },
                  ]}
                >
                  <MaterialIcons
                    name={isDone ? 'check' : step.icon}
                    size={16}
                    color={isPending ? theme.textMuted : '#fff'}
                  />
                </Animated.View>
                {idx < STEPS.length - 1 && (
                  <View style={[styles.connector, { backgroundColor: isDone ? '#16a34a' : theme.border }]} />
                )}
              </View>
              <View style={styles.stepContent}>
                <Text style={[styles.stepLabel, {
                  color: isPending ? theme.textMuted : isActive ? theme.primary : theme.textPrimary,
                  fontWeight: isActive ? '800' : '600',
                }]}>
                  {step.label}
                </Text>
                {isActive && (
                  <Text style={[styles.stepActiveText, { color: theme.textSecondary }]}>In progress…</Text>
                )}
                {isDone && (
                  <Text style={[styles.stepDoneText, { color: '#16a34a' }]}>Completed</Text>
                )}
              </View>
              {isDone && (
                <MaterialIcons name="check-circle" size={18} color="#16a34a" />
              )}
            </View>
          );
        })}
      </View>

      {/* Order Summary */}
      <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.summaryRow}>
          <MaterialIcons name="receipt-long" size={18} color={theme.textMuted} />
          <Text style={[styles.summaryText, { color: theme.textSecondary }]}>Zinger Burger × 2, Mango Shake, Fries × 2</Text>
        </View>
        <View style={styles.summaryRow}>
          <MaterialIcons name="location-on" size={18} color={theme.textMuted} />
          <Text style={[styles.summaryText, { color: theme.textSecondary }]}>House 12, Block C, Johar Town, Lahore</Text>
        </View>
      </View>

      <View style={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 20 }}>
        <TouchableOpacity
          style={[styles.doneBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
          onPress={() => navigation.navigate('HomeTab')}
          activeOpacity={0.8}
        >
          <Text style={[styles.doneBtnText, { color: theme.textSecondary }]}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  backBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  headerCenter: { flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  headerSub: { fontSize: 12, fontWeight: '600' },
  helpBtn: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  etaBanner: { marginHorizontal: 20, marginTop: 20, borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  etaLabel: { color: '#ffffffcc', fontSize: 12, fontWeight: '600', marginBottom: 4 },
  etaTime: { color: '#fff', fontSize: 30, fontWeight: '900', marginBottom: 2 },
  etaStatus: { color: '#ffffffcc', fontSize: 13, fontWeight: '500' },
  etaEmoji: { fontSize: 48 },
  progressSection: { marginHorizontal: 20, marginTop: 16, borderRadius: 16, borderWidth: 1, padding: 16 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  progressLabel: { fontSize: 13, fontWeight: '600' },
  progressPct: { fontSize: 13, fontWeight: '800' },
  progressTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 4 },
  timelineCard: { marginHorizontal: 20, marginTop: 16, borderRadius: 16, borderWidth: 1, padding: 16 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  stepLeft: { alignItems: 'center', width: 36 },
  stepIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  connector: { width: 2, height: 24, marginTop: 2, marginBottom: 2 },
  stepContent: { flex: 1, paddingLeft: 12, paddingTop: 6, paddingBottom: 8 },
  stepLabel: { fontSize: 14 },
  stepActiveText: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  stepDoneText: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  summaryCard: { marginHorizontal: 20, marginTop: 16, borderRadius: 16, borderWidth: 1, padding: 14, gap: 10 },
  summaryRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  summaryText: { flex: 1, fontSize: 13, fontWeight: '500', lineHeight: 18 },
  doneBtn: { height: 50, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  doneBtnText: { fontSize: 15, fontWeight: '700' },
});
