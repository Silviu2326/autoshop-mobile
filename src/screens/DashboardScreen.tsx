import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme/colors';
import { Wrench, Users, Car, DollarSign, Calendar } from 'lucide-react-native';

export function DashboardScreen() {
  const { user } = useAuth();
  const navigation = useNavigation<any>();

  // Simulated data (replace with actual API calls)
  const stats = [
    { label: 'Órdenes Activas', value: '12', icon: Wrench, color: colors.pink },
    { label: 'Clientes', value: '48', icon: Users, color: colors.violet },
    { label: 'Vehículos', value: '67', icon: Car, color: colors.lime },
    { label: 'Ingresos Hoy', value: '$2,450', icon: DollarSign, color: colors.lime },
  ];

  const quickActions = [
    { label: 'Nueva Orden', icon: Wrench, onPress: () => navigation.navigate('CreateWorkOrder') },
    { label: 'Nuevo Cliente', icon: Users, onPress: () => navigation.navigate('CreateCustomer') },
    { label: 'Nueva Cita', icon: Calendar, onPress: () => navigation.navigate('CreateAppointment') },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hola, {user?.name || 'Mecánico'}</Text>
          <Text style={styles.subtitle}>Resumen de tu taller</Text>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <Card key={index} style={styles.statCard}>
              <stat.icon size={24} color={stat.color} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Card>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        <View style={styles.actionsRow}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.actionButton}
              onPress={action.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.actionIcon}>
                <action.icon size={20} color={colors.lime} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Órdenes Recientes</Text>
        <Card style={styles.recentCard}>
          <EmptyState message="Sin órdenes recientes" />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  header: {
    marginBottom: 8,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.onDark,
  },
  subtitle: {
    fontSize: 14,
    color: colors.onDarkMuted,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '47%',
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.onDark,
  },
  statLabel: {
    fontSize: 12,
    color: colors.onDarkMuted,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.onDark,
    marginTop: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.hairlineViolet,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.onDark,
    textAlign: 'center',
  },
  recentCard: {
    padding: 24,
  },
});
