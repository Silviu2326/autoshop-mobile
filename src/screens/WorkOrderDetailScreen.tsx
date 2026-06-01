import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { Wrench, User, Car, DollarSign, Clock, FileText } from 'lucide-react-native';

export function WorkOrderDetailScreen() {
  const route = useRoute<any>();
  const order = {
    id: route.params?.id || '1',
    woNumber: 'WO-001',
    title: 'Cambio de aceite y revisión general',
    customer: 'Juan Pérez',
    vehicle: 'Toyota Corolla 2020',
    status: 'in_progress',
    createdAt: '2024-06-01',
    total: 245.50,
    items: [
      { description: 'Aceite sintético 5W-30', quantity: 1, unitPrice: 45.00, total: 45.00 },
      { description: 'Filtro de aceite', quantity: 1, unitPrice: 15.00, total: 15.00 },
      { description: 'Mano de obra', quantity: 2, unitPrice: 92.75, total: 185.50 },
    ],
    notes: 'Cliente reporta ruido en frenos. Revisar pastillas.',
  };

  const statusColors: Record<string, { bg: string; text: string }> = {
    pending: { bg: colors.warning + '20', text: colors.warning },
    in_progress: { bg: colors.violet + '20', text: colors.violet },
    completed: { bg: colors.lime + '20', text: colors.lime },
  };

  const statusLabels: Record<string, string> = {
    pending: 'Pendiente',
    in_progress: 'En Progreso',
    completed: 'Completada',
  };

  const s = statusColors[order.status] || statusColors.pending;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.woNumber}>{order.woNumber}</Text>
          <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
            <Text style={[styles.statusText, { color: s.text }]}>{statusLabels[order.status]}</Text>
          </View>
        </View>

        <Text style={styles.title}>{order.title}</Text>

        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <User size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Cliente</Text>
              <Text style={styles.value}>{order.customer}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Car size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Vehículo</Text>
              <Text style={styles.value}>{order.vehicle}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Clock size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Fecha</Text>
              <Text style={styles.value}>{order.createdAt}</Text>
            </View>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Items</Text>
        {order.items.map((item, i) => (
          <Card key={i} style={styles.itemCard}>
            <View style={styles.itemRow}>
              <Text style={styles.itemDesc}>{item.description}</Text>
              <Text style={styles.itemTotal}>${item.total.toFixed(2)}</Text>
            </View>
            <Text style={styles.itemMeta}>{item.quantity} x ${item.unitPrice.toFixed(2)}</Text>
          </Card>
        ))}

        <Card style={styles.totalCard}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${order.total.toFixed(2)}</Text>
          </View>
        </Card>

        {order.notes && (
          <Card style={styles.notesCard}>
            <View style={styles.notesHeader}>
              <FileText size={16} color={colors.onDarkMuted} />
              <Text style={styles.notesLabel}>Notas</Text>
            </View>
            <Text style={styles.notesText}>{order.notes}</Text>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  woNumber: { fontSize: 14, fontWeight: '600', color: colors.onDarkMuted },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 12, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700', color: colors.onDark, marginBottom: 16 },
  infoCard: { padding: 16, gap: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  label: { fontSize: 12, color: colors.onDarkMuted, marginBottom: 2 },
  value: { fontSize: 15, color: colors.onDark },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: colors.onDark, marginTop: 8, marginBottom: 4 },
  itemCard: { padding: 14 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  itemDesc: { fontSize: 15, color: colors.onDark, flex: 1 },
  itemTotal: { fontSize: 15, fontWeight: '700', color: colors.lime },
  itemMeta: { fontSize: 13, color: colors.onDarkMuted },
  totalCard: { padding: 16, marginTop: 4 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 18, fontWeight: '600', color: colors.onDark },
  totalValue: { fontSize: 20, fontWeight: '700', color: colors.lime },
  notesCard: { padding: 16 },
  notesHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  notesLabel: { fontSize: 14, fontWeight: '600', color: colors.onDarkMuted },
  notesText: { fontSize: 14, color: colors.onDark, lineHeight: 20 },
});