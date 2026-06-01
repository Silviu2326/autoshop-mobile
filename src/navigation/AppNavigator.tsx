import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home, Wrench, Users, Calendar, MoreHorizontal } from 'lucide-react-native';
import { colors } from '../theme/colors';

import { DashboardScreen } from '../screens/DashboardScreen';
import { WorkOrdersScreen } from '../screens/WorkOrdersScreen';
import { WorkOrderDetailScreen } from '../screens/WorkOrderDetailScreen';
import { CreateWorkOrderScreen } from '../screens/CreateWorkOrderScreen';
import { CustomersScreen } from '../screens/CustomersScreen';
import { CustomerDetailScreen } from '../screens/CustomerDetailScreen';
import { CreateCustomerScreen } from '../screens/CreateCustomerScreen';
import { AppointmentsScreen } from '../screens/AppointmentsScreen';
import { AppointmentDetailScreen } from '../screens/AppointmentDetailScreen';
import { CreateAppointmentScreen } from '../screens/CreateAppointmentScreen';
import { MoreScreen } from '../screens/MoreScreen';
import { InventoryScreen } from '../screens/InventoryScreen';
import { InvoicesScreen } from '../screens/InvoicesScreen';
import { WhatsAppScreen } from '../screens/WhatsAppScreen';
import { AnalyticsScreen } from '../screens/AnalyticsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { VehiclesScreen } from '../screens/VehiclesScreen';
import { VehicleDetailScreen } from '../screens/VehicleDetailScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.night,
          borderTopColor: colors.hairlineViolet,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: colors.lime,
        tabBarInactiveTintColor: colors.onDarkFaint,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="WorkOrders"
        component={WorkOrdersScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Wrench size={size} color={color} />,
          tabBarLabel: 'Órdenes',
        }}
      />
      <Tab.Screen
        name="Customers"
        component={CustomersScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Users size={size} color={color} />,
          tabBarLabel: 'Clientes',
        }}
      />
      <Tab.Screen
        name="Appointments"
        component={AppointmentsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Calendar size={size} color={color} />,
          tabBarLabel: 'Citas',
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          tabBarIcon: ({ color, size }) => <MoreHorizontal size={size} color={color} />,
          tabBarLabel: 'Más',
        }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.night },
        headerTintColor: colors.onDark,
        headerTitleStyle: { fontWeight: '600' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="WorkOrderDetail" component={WorkOrderDetailScreen} options={{ title: 'Detalle de Orden' }} />
      <Stack.Screen name="CreateWorkOrder" component={CreateWorkOrderScreen} options={{ title: 'Nueva Orden' }} />
      <Stack.Screen name="CustomerDetail" component={CustomerDetailScreen} options={{ title: 'Detalle Cliente' }} />
      <Stack.Screen name="CreateCustomer" component={CreateCustomerScreen} options={{ title: 'Nuevo Cliente' }} />
      <Stack.Screen name="AppointmentDetail" component={AppointmentDetailScreen} options={{ title: 'Detalle Cita' }} />
      <Stack.Screen name="CreateAppointment" component={CreateAppointmentScreen} options={{ title: 'Nueva Cita' }} />
      <Stack.Screen name="Inventory" component={InventoryScreen} options={{ title: 'Inventario' }} />
      <Stack.Screen name="Invoices" component={InvoicesScreen} options={{ title: 'Facturas' }} />
      <Stack.Screen name="WhatsApp" component={WhatsAppScreen} options={{ title: 'WhatsApp' }} />
      <Stack.Screen name="Analytics" component={AnalyticsScreen} options={{ title: 'Analítica' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Configuración' }} />
      <Stack.Screen name="Vehicles" component={VehiclesScreen} options={{ title: 'Vehículos' }} />
      <Stack.Screen name="VehicleDetail" component={VehicleDetailScreen} options={{ title: 'Detalle Vehículo' }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
