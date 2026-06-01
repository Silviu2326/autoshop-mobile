import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme/colors';
import { Package, AlertTriangle, ChevronRight } from 'lucide-react-native';

const mockInventory = [
  { id: '1', name: 'Aceite sintético 5W-30', sku: 'OIL-001', quantity: 24, minStock: 10, unitPrice: 45 },
  { id: '2', name: 'Filtro de aceite', sku: 'FLT-001', quantity: 8, minStock: 15, unitPrice: 15 },
  { id: '3', name: 'Pastillas de freno', sku: 'BRK-001', quantity: 32, minStock: 10, unitPrice: 65 },
];

export function InventoryScreen() {
  const navigation = useNavigation();

  const renderItem = ({ item }: { item: typeof mockInventory[0] }) => {
    const lowStock = item.quantity <= item.minStock;
    return (
      <TouchableOpacity activeOpacity={0.7}>
        <Card style={styles.itemCard}>
          <View style={styles.itemHeader}>
            <View style={styles.itemLeft}>
              <Package size={20} color={colors.violet} />
              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sku}>{item.sku}</Text>
              </View>
            </View>
            {lowStock && <AlertTriangle size={18} color={colors.warning} />}
            <ChevronRight size={20} color={colors.onDarkFaint} />
          </View>
          <View style={styles.itemFooter}>
            <Text style={[styles.quantity, lowStock && styles.lowStock]}>
              Stock: {item.quantity} / Min: {item.minStock}
            </Text>
            <Text style={styles.price}>${item.unitPrice}</Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inventario</Text>
      </View>
      <FlatList
        data={mockInventory}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState icon={Package} title="Sin productos" subtitle="Agrega productos al inventario" />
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
  name: { fontSize: 15, fontWeight: '600', color: colors.onDark },
  sku: { fontSize: 13, color: colors.onDarkMuted },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  quantity: { fontSize: 13, color: colors.onDarkMuted },
  lowStock: { color: colors.warning, fontWeight: '600' },
  price: { fontSize: 15, fontWeight: '700', color: colors.lime },
});