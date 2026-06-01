import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { colors } from '../theme/colors';
import { Plus, Wrench, ChevronRight } from 'lucide-react-native';

const mockWorkOrders = [
  { id: '1', woNumber: 'WO-001', title: 'Cambio de aceite', customer: 'Juan Pérez', status: 'in_progress', total: 120 },
  { id: '2', woNumber: 'WO-002', title: 'Frenos delanteros', customer: 'María López', status: 'pending', total: 350 },
  { id: '3', woNumber: 'WO-003', title: 'Alineación', customer: 'Carlos Ruiz', status: 'completed', total: 80 },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  pending: { bg: colors.warning + '20', text: colors.warning },
  in_progress: { bg: colors.violet + '20', text: colors.violet },
  completed: { bg: colors.lime + '20', text: colors.lime },
  approved: { bg: colors.electricBlue + '20', text: colors.electricBlue },
};

const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  in_progress: 'En Progreso',
  completed: 'Completada',
  approved: 'Aprobada',
};

export function WorkOrdersScreen() {
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: typeof mockWorkOrders[0] }) => {
    const status = statusColors[item.status] || statusColors.pending;
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('WorkOrderDetail', { id: item.id })}
        activeOpacity={0.7}
      >
        <Card style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <View style={styles.itemLeft}>
              <Wrench size={20} color={colors.violet} />
              <Text style={styles.woNumber}>{item.woNumber}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <Text style={[styles.statusText, { color: status.text }]}>
                {statusLabels[item.status] || item.status}
              </Text>
            </View>
          </View>
          <Text style={styles.title}>{item.title}</Text>
          <View style={styles.itemFooter}>
            <Text style={styles.customer}>{item.customer}</Text>
            <Text style={styles.total}>${item.total}</Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Órdenes de Trabajo</Text>
        <Button
          title="Nueva"
          onPress={() => navigation.navigate('CreateWorkOrder')}
          icon={<Plus size={16} color={colors.onDark} />}
          size="sm"
        />
      </View>
      <FlatList
        data={mockWorkOrders}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon={Wrench}
            title="Sin órdenes"
            subtitle="Crea tu primera orden de trabajo"
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.hairlineViolet,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.onDark,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  separator: {
    height: 8,
  },
  itemCard: {
    padding: 16,
    gap: 8,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  woNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.onDark,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.onDark,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  customer: {
    fontSize: 14,
    color: colors.onDarkMuted,
  },
  total: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.lime,
  },
});
