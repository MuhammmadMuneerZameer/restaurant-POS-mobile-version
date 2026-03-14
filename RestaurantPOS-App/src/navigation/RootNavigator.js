import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ROLES } from '../theme/themes';

import LoginScreen from '../screens/auth/LoginScreen';
import CustomerTabs from './CustomerTabs';
import EmployeeTabs from './EmployeeTabs';
import AdminTabs from './AdminTabs';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isAuthenticated, user } = useAuth();
  const { theme } = useTheme();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : user?.role === ROLES.CUSTOMER ? (
        <Stack.Screen name="CustomerApp" component={CustomerTabs} />
      ) : user?.role === ROLES.EMPLOYEE ? (
        <Stack.Screen name="EmployeeApp" component={EmployeeTabs} />
      ) : (
        <Stack.Screen name="AdminApp" component={AdminTabs} />
      )}
    </Stack.Navigator>
  );
}
