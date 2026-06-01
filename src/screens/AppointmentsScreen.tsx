import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { Calendar, Plus, Clock, User, Car } from 'lucide-react-native';

const mockAppointments = [
  { id: '1', customer: 'Juan Pérez', vehicle: 'Toyota Corolla', date: '2024-06-15', time: '10:00', status: 'scheduled', serviceType: 'Mantenimiento' },
  { id: '2', customer: 'María López', vehicle: 'Honda Civic', date: '2024-06-15', time: '14:00', status: 'in_progress', serviceType: 'Frenos' },
  { id: '3', customer: 'Carlos Ruiz', vehicle: 'Ford F-150', date: '2024-06-16', time: '09:00', status: 'completed', serviceType: 'Alineación' },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  scheduled: { bg: colors.violet + '20', text: colors.violet },
  in_progress: { bg: colors.warning + '20', text: colors.warning },
  completed: { bg: colors.lime + '20', text: colors.lime },
  cancelled: { bg: colors.pink + '20', text: colors.pink },
};

const statusLabels: Record<string, string> = {
  scheduled: 'Programada',
  in_progress: 'En Progreso',
  completed: 'Completada',
  cancelled: 'Cancelada',
};

export function AppointmentsScreen() {
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: typeof mockAppointments[0] }) => {
    const status = statusColors[item.status] || statusColors.scheduled;
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('AppointmentDetail', { id: item.id })}
        activeOpacity={0.7}
      >
        <Card style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <View style={styles.itemLeft}>
              <Calendar size={20} color={colors.violet} />
              <Text style={styles.date}>{item.date}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <Text style={[styles.statusText, { color: status.text }]}>
                {statusLabels[item.status]}
              </Text>
            </View>
          </View>
          <Text style={styles.serviceType}>{item.serviceType}</Text>
          <View style={styles.itemFooter}>
            <View style={styles.row}>
              <User size={14} color={colors.onDarkMuted} />
              <Text style={styles.detail}>{item.customer}</Text>
            </View>
            <View style={styles.row}>
              <Clock size={14} color={colors.onDarkMuted} />
              <Text style={styles.detail}>{item.time}</Text>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Citas</Text>
        <Button
          title="Nueva"
          onPress={() => navigation.navigate('CreateAppointment')}
          icon={<Plus size={16} color={colors.onDark} />}
          size="sm"
        />
      </View>
      <FlatList
        data={mockAppointments}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon={Calendar}
            title="Sin citas"
            subtitle="Programa tu primera cita"
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.hairlineViolet },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.onDark },
  list: { padding: 16, gap: 12 },
  separator: { height: 8 },
  itemCard: { padding: 16, gap: 8 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  date: { fontSize: 14, fontWeight: '600', color: colors.onDark },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 12, fontWeight: '500' },
  serviceType: { fontSize: 16, fontWeight: '600', color: colors.onDark },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detail: { fontSize: 13, color: colors.onDarkMuted },
});