import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { Calendar, User, Car, Wrench, Clock } from 'lucide-react-native';

export function AppointmentDetailScreen() {
  const route = useRoute<any>();
  const appointment = {
    id: route.params?.id || '1',
    customer: 'Juan Pérez',
    vehicle: 'Toyota Corolla 2020',
    date: '2024-06-15',
    time: '10:00',
    serviceType: 'Mantenimiento general',
    status: 'scheduled',
    notes: 'Revisar nivel de refrigerante',
  };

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

  const s = statusColors[appointment.status] || statusColors.scheduled;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
            <Text style={[styles.statusText, { color: s.text }]}>
              {statusLabels[appointment.status]}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>{appointment.serviceType}</Text>

        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <User size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Cliente</Text>
              <Text style={styles.value}>{appointment.customer}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Car size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Vehículo</Text>
              <Text style={styles.value}>{appointment.vehicle}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Calendar size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Fecha</Text>
              <Text style={styles.value}>{appointment.date}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Clock size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Hora</Text>
              <Text style={styles.value}>{appointment.time}</Text>
            </View>
          </View>
        </Card>

        {appointment.notes && (
          <Card style={styles.notesCard}>
            <Text style={styles.notesLabel}>Notas</Text>
            <Text style={styles.notesText}>{appointment.notes}</Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 12 },
  header: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  statusText: { fontSize: 12, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '700', color: colors.onDark, marginBottom: 16 },
  infoCard: { padding: 16, gap: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  label: { fontSize: 12, color: colors.onDarkMuted, marginBottom: 2 },
  value: { fontSize: 15, color: colors.onDark },
  notesCard: { padding: 16 },
  notesLabel: { fontSize: 14, fontWeight: '600', color: colors.onDarkMuted, marginBottom: 8 },
  notesText: { fontSize: 14, color: colors.onDark, lineHeight: 20 },
});