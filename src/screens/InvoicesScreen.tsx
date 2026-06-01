import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme/colors';
import { FileText, CheckCircle, Clock, XCircle } from 'lucide-react-native';

const mockInvoices = [
  { id: '1', invoiceNumber: 'INV-001', customer: 'Juan Pérez', total: 245.50, status: 'paid', date: '2024-06-01' },
  { id: '2', invoiceNumber: 'INV-002', customer: 'María López', total: 350.00, status: 'pending', date: '2024-06-02' },
  { id: '3', invoiceNumber: 'INV-003', customer: 'Carlos Ruiz', total: 120.00, status: 'cancelled', date: '2024-05-28' },
];

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  paid: { icon: CheckCircle, color: colors.lime, label: 'Pagada' },
  pending: { icon: Clock, color: colors.warning, label: 'Pendiente' },
  cancelled: { icon: XCircle, color: colors.pink, label: 'Cancelada' },
};

export function InvoicesScreen() {
  const renderItem = ({ item }: { item: typeof mockInvoices[0] }) => {
    const cfg = statusConfig[item.status] || statusConfig.pending;
    const Icon = cfg.icon;
    return (
      <TouchableOpacity activeOpacity={0.7}>
        <Card style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <View style={styles.itemLeft}>
              <FileText size={20} color={colors.violet} />
              <View>
                <Text style={styles.invoiceNumber}>{item.invoiceNumber}</Text>
                <Text style={styles.customer}>{item.customer}</Text>
              </View>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: cfg.color + '20' }]}>
              <Icon size={14} color={cfg.color} />
              <Text style={[styles.statusText, { color: cfg.color }]}>{cfg.label}</Text>
            </View>
          </View>
          <View style={styles.itemFooter}>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.total}>${item.total.toFixed(2)}</Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Facturas</Text>
      </View>
      <FlatList
        data={mockInvoices}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState icon={FileText} title="Sin facturas" subtitle="Crea tu primera factura" />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: colors.hairlineViolet },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.onDark },
  list: { padding: 16, gap: 12 },
  separator: { height: 8 },
  itemCard: { padding: 16, gap: 8 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  invoiceNumber: { fontSize: 15, fontWeight: '600', color: colors.onDark },
  customer: { fontSize: 13, color: colors.onDarkMuted },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 12, fontWeight: '500' },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  date: { fontSize: 13, color: colors.onDarkMuted },
  total: { fontSize: 16, fontWeight: '700', color: colors.lime },
});