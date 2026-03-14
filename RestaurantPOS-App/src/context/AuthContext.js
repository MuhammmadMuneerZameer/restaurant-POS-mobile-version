import React, { createContext, useContext, useState, useCallback } from 'react';
import { ROLES } from '../theme/themes';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = not logged in

  /**
   * Simulates a login. In production this would call an API.
   * Returns { success, error }
   */
  const login = useCallback(async ({ identifier, password, role }) => {
    // Demo: accept any non-empty credentials
    if (!identifier.trim() || !password.trim()) {
      return { success: false, error: 'Please fill in all fields.' };
    }

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 900));

    const profiles = {
      [ROLES.CUSTOMER]: {
        id: 'cust_001',
        name: 'Ayesha Khan',
        email: identifier,
        role: ROLES.CUSTOMER,
        avatar: null,
        memberSince: '2024',
      },
      [ROLES.EMPLOYEE]: {
        id: 'emp_042',
        name: 'Hassan Raza',
        staffId: identifier,
        role: ROLES.EMPLOYEE,
        jobTitle: 'Head Chef',
        shift: 'Morning  08:00 – 16:00',
        avatar: null,
      },
      [ROLES.ADMIN]: {
        id: 'adm_001',
        name: 'Bilal Mahmood',
        email: identifier,
        role: ROLES.ADMIN,
        title: 'Store Manager',
        avatar: null,
      },
    };

    setUser(profiles[role]);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
