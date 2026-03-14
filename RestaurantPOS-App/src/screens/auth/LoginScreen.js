import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { ROLES, roleColors } from '../../theme/themes';

const { width } = Dimensions.get('window');

const ROLE_OPTIONS = [
  {
    key: ROLES.CUSTOMER,
    label: 'Customer',
    icon: 'restaurant',
    subLabel: 'Order & Reserve',
  },
  {
    key: ROLES.EMPLOYEE,
    label: 'Employee',
    icon: 'badge',
    subLabel: 'Staff Portal',
  },
  {
    key: ROLES.ADMIN,
    label: 'Admin',
    icon: 'admin_panel_settings',
    subLabel: 'Management',
  },
];

export default function LoginScreen() {
  const { theme, applyRole, toggleColorScheme } = useTheme();
  const { login } = useAuth();
  const insets = useSafeAreaInsets();

  const [selectedRole, setSelectedRole] = useState(ROLES.CUSTOMER);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Animated value for the sliding indicator under the role tabs
  const slideAnim = useRef(new Animated.Value(0)).current;
  const roleIndex = ROLE_OPTIONS.findIndex((r) => r.key === selectedRole);
  const tabWidth = (width - 48) / 3;

  const handleRoleSelect = useCallback(
    (role, index) => {
      setSelectedRole(role);
      applyRole(role);
      setIdentifier('');
      setPassword('');
      Animated.spring(slideAnim, {
        toValue: index * tabWidth,
        useNativeDriver: true,
        tension: 60,
        friction: 8,
      }).start();
    },
    [applyRole, slideAnim, tabWidth],
  );

  const handleLogin = useCallback(async () => {
    setLoading(true);
    const result = await login({ identifier, password, role: selectedRole });
    setLoading(false);
    if (!result.success) {
      Alert.alert('Login Failed', result.error);
    }
    // Navigation happens automatically via RootNavigator watching isAuthenticated
  }, [login, identifier, password, selectedRole]);

  const rc = roleColors[selectedRole];
  const isDark = theme.isDark;

  const identifierLabel =
    selectedRole === ROLES.EMPLOYEE ? 'Staff ID or Email' : 'Email Address';
  const identifierIcon =
    selectedRole === ROLES.EMPLOYEE ? 'badge' : 'mail-outline';
  const identifierPlaceholder =
    selectedRole === ROLES.EMPLOYEE
      ? 'e.g. EMP-0042 or staff@resto.com'
      : selectedRole === ROLES.ADMIN
      ? 'admin@restaurant.com'
      : 'you@email.com';

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />

      {/* Top gradient accent */}
      <LinearGradient
        colors={[rc.gradientStart + '30', 'transparent']}
        style={styles.topGradient}
        pointerEvents="none"
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* Dark mode toggle */}
          <TouchableOpacity
            onPress={toggleColorScheme}
            style={[styles.darkToggle, { backgroundColor: theme.surface }]}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name={isDark ? 'light-mode' : 'dark-mode'}
              size={20}
              color={theme.textSecondary}
            />
          </TouchableOpacity>

          {/* Brand Logo */}
          <View style={styles.logoSection}>
            <LinearGradient
              colors={[rc.gradientStart, rc.gradientEnd]}
              style={styles.logoBox}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <MaterialIcons name="restaurant" size={32} color="#fff" />
            </LinearGradient>
            <Text style={[styles.brandName, { color: theme.textPrimary }]}>
              Gusto POS
            </Text>
            <Text style={[styles.brandSub, { color: theme.textSecondary }]}>
              Smart Restaurant Platform
            </Text>
          </View>

          {/* Role Selector */}
          <View style={[styles.roleSelectorCard, { backgroundColor: theme.surface }]}>
            <Text style={[styles.roleSelectorLabel, { color: theme.textSecondary }]}>
              Sign in as
            </Text>
            <View style={[styles.roleTabs, { backgroundColor: theme.inputBg }]}>
              {/* Sliding indicator */}
              <Animated.View
                style={[
                  styles.roleSlider,
                  {
                    width: tabWidth,
                    backgroundColor: rc.primary,
                    transform: [{ translateX: slideAnim }],
                  },
                ]}
              />
              {ROLE_OPTIONS.map((opt, idx) => {
                const isActive = opt.key === selectedRole;
                return (
                  <TouchableOpacity
                    key={opt.key}
                    style={[styles.roleTab, { width: tabWidth }]}
                    onPress={() => handleRoleSelect(opt.key, idx)}
                    activeOpacity={0.8}
                  >
                    <MaterialIcons
                      name={opt.icon}
                      size={18}
                      color={isActive ? '#fff' : theme.textSecondary}
                    />
                    <Text
                      style={[
                        styles.roleTabText,
                        { color: isActive ? '#fff' : theme.textSecondary },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Active role badge */}
            <View style={[styles.roleBadge, { backgroundColor: rc.primaryFaint }]}>
              <MaterialIcons name={ROLE_OPTIONS[roleIndex].icon} size={14} color={rc.primary} />
              <Text style={[styles.roleBadgeText, { color: rc.primary }]}>
                Logging in as{' '}
                <Text style={{ fontWeight: '700' }}>
                  {ROLE_OPTIONS[roleIndex].subLabel}
                </Text>
              </Text>
            </View>
          </View>

          {/* Login Form */}
          <View style={[styles.formCard, { backgroundColor: theme.surface }]}>

            {/* Identifier field */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                {identifierLabel}
              </Text>
              <View
                style={[
                  styles.inputRow,
                  {
                    backgroundColor: theme.inputBg,
                    borderColor: identifier ? rc.primary + '60' : theme.border,
                  },
                ]}
              >
                <MaterialIcons
                  name={identifierIcon}
                  size={20}
                  color={identifier ? rc.primary : theme.textMuted}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, { color: theme.textPrimary }]}
                  placeholder={identifierPlaceholder}
                  placeholderTextColor={theme.textMuted}
                  value={identifier}
                  onChangeText={setIdentifier}
                  autoCapitalize="none"
                  keyboardType={
                    selectedRole === ROLES.EMPLOYEE ? 'default' : 'email-address'
                  }
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Password field */}
            <View style={styles.fieldGroup}>
              <View style={styles.fieldLabelRow}>
                <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                  Password
                </Text>
                <TouchableOpacity activeOpacity={0.7}>
                  <Text style={[styles.forgotText, { color: rc.primary }]}>
                    Forgot?
                  </Text>
                </TouchableOpacity>
              </View>
              <View
                style={[
                  styles.inputRow,
                  {
                    backgroundColor: theme.inputBg,
                    borderColor: password ? rc.primary + '60' : theme.border,
                  },
                ]}
              >
                <MaterialIcons
                  name="lock-outline"
                  size={20}
                  color={password ? rc.primary : theme.textMuted}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, { color: theme.textPrimary }]}
                  placeholder="Enter your password"
                  placeholderTextColor={theme.textMuted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((p) => !p)}
                  style={styles.eyeBtn}
                  activeOpacity={0.7}
                >
                  <MaterialIcons
                    name={showPassword ? 'visibility' : 'visibility-off'}
                    size={20}
                    color={theme.textMuted}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
              style={styles.loginBtnWrapper}
            >
              <LinearGradient
                colors={[rc.gradientStart, rc.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.loginBtn}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <>
                    <Text style={styles.loginBtnText}>
                      {selectedRole === ROLES.EMPLOYEE ? 'Authenticate' : 'Sign In'}
                    </Text>
                    <MaterialIcons name="arrow-forward" size={20} color="#fff" />
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
              <Text style={[styles.dividerText, { color: theme.textMuted }]}>
                Don't have an account?
              </Text>
              <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
            </View>

            {/* Sign Up link */}
            <TouchableOpacity
              style={[
                styles.signupBtn,
                { borderColor: rc.primary + '60', backgroundColor: rc.primaryFaint },
              ]}
              activeOpacity={0.8}
            >
              <Text style={[styles.signupBtnText, { color: rc.primary }]}>
                Create Account
              </Text>
            </TouchableOpacity>
          </View>

          {/* Security note for Employee */}
          {selectedRole === ROLES.EMPLOYEE && (
            <View style={[styles.securityBadge, { backgroundColor: '#dcfce7' }]}>
              <MaterialIcons name="verified-user" size={14} color="#16a34a" />
              <Text style={[styles.securityText, { color: '#16a34a' }]}>
                AES-256 Encrypted · Authorized Personnel Only
              </Text>
            </View>
          )}

          {/* Footer */}
          <Text style={[styles.footer, { color: theme.textMuted }]}>
            © 2026 Gusto POS · Privacy · Terms
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
    zIndex: 0,
  },
  scroll: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  darkToggle: {
    alignSelf: 'flex-end',
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  // Logo
  logoSection: {
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 8,
  },
  logoBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  brandName: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  brandSub: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.2,
  },

  // Role selector
  roleSelectorCard: {
    width: '100%',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  roleSelectorLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  roleTabs: {
    flexDirection: 'row',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    height: 52,
    marginBottom: 12,
  },
  roleSlider: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 12,
    zIndex: 0,
  },
  roleTab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    zIndex: 1,
  },
  roleTabText: {
    fontSize: 13,
    fontWeight: '700',
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  roleBadgeText: {
    fontSize: 12,
    fontWeight: '500',
  },

  // Form
  formCard: {
    width: '100%',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  fieldGroup: { marginBottom: 16 },
  fieldLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 8 },
  forgotText: { fontSize: 13, fontWeight: '600' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1.5,
    height: 54,
    paddingHorizontal: 14,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    height: '100%',
  },
  eyeBtn: {
    padding: 4,
    marginLeft: 6,
  },

  // Login button
  loginBtnWrapper: {
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 4,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  loginBtn: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  loginBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 12, fontWeight: '500' },

  // Sign up
  signupBtn: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },

  // Security badge
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 16,
    alignSelf: 'stretch',
  },
  securityText: {
    fontSize: 12,
    fontWeight: '600',
  },

  // Footer
  footer: {
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 8,
  },
});
