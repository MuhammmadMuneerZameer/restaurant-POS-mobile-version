/**
 * Role-based theme definitions.
 * Each role has its own primary color, background tints, and gradient pair.
 * Light/dark variants are both defined here.
 */

export const ROLES = {
  CUSTOMER: 'customer',
  EMPLOYEE: 'employee',
  ADMIN: 'admin',
};

const roleColors = {
  [ROLES.CUSTOMER]: {
    primary: '#ee5b2b',
    primaryDark: '#c94820',
    primaryLight: '#f97c52',
    primaryFaint: '#fff0eb',
    primaryFaintDark: '#3d1a0e',
    gradientStart: '#ee5b2b',
    gradientEnd: '#f97c52',
    bgDark: '#221510',
    label: 'Customer',
    icon: 'restaurant',
  },
  [ROLES.EMPLOYEE]: {
    primary: '#ec3713',
    primaryDark: '#c42d0e',
    primaryLight: '#f05c38',
    primaryFaint: '#fff0ed',
    primaryFaintDark: '#3b1208',
    gradientStart: '#ec3713',
    gradientEnd: '#f05c38',
    bgDark: '#221310',
    label: 'Employee',
    icon: 'badge',
  },
  [ROLES.ADMIN]: {
    primary: '#e11d48',
    primaryDark: '#be1037',
    primaryLight: '#f43f68',
    primaryFaint: '#fff0f3',
    primaryFaintDark: '#3b0a1c',
    gradientStart: '#e11d48',
    gradientEnd: '#f43f68',
    bgDark: '#101322',
    label: 'Admin',
    icon: 'admin_panel_settings',
  },
};

const baseLight = {
  background: '#f8f6f6',
  surface: '#ffffff',
  surfaceSecondary: '#f1f5f9',
  border: '#e2e8f0',
  textPrimary: '#0f172a',
  textSecondary: '#64748b',
  textMuted: '#94a3b8',
  inputBg: '#f1f5f9',
  shadow: '#000000',
  isDark: false,
};

const baseDark = {
  surface: '#1e293b',
  surfaceSecondary: '#0f172a',
  border: '#1e293b',
  textPrimary: '#f1f5f9',
  textSecondary: '#94a3b8',
  textMuted: '#475569',
  inputBg: '#1e293b',
  shadow: '#000000',
  isDark: true,
};

export function buildTheme(role, colorScheme) {
  const rc = roleColors[role] || roleColors[ROLES.CUSTOMER];
  const isDark = colorScheme === 'dark';

  const base = isDark
    ? { ...baseDark, background: rc.bgDark }
    : { ...baseLight };

  return {
    ...base,
    ...rc,
    role,
    colorScheme,
  };
}

export { roleColors };
