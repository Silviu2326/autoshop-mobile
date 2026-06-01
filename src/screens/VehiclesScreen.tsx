import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme/colors';
import { Car, Gauge, ChevronRight } from 'lucide-react-native';

const mockVehicles = [
  { id: '1', make: 'Toyota', model: 'Corolla', year: 2020, plate: 'ABC-123', mileage: 45000, customer: 'Juan Pérez' },
  { id: '2', make: 'Honda', model: 'Civic', year: 2019, plate: 'DEF-456', mileage: 62000, customer: 'María López' },
  { id: '3', make: 'Ford', model: 'F-150', year: 2021, plate: 'GHI-789', mileage: 28000, customer: 'Carlos Ruiz' },
];

export function VehiclesScreen() {
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: typeof mockVehicles[0] }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('VehicleDetail', { id: item.id })}
      activeOpacity={0.7}
    >
      <Card style={styles.itemCard}>
        <View style={styles.itemHeader}>
          <View style={styles.itemLeft}>
            <View style={styles.iconContainer}>
              <Car size={20} color={colors.lime} />
            </View>
            <View>
              <Text style={styles.name}>{item.make} {item.model}</Text>
              <Text style={styles.plate}>{item.plate} • {item.year}</Text>
            </View>
          </View>
          <ChevronRight size={20} color={colors.onDarkFaint} />
        </View>
        <View style={styles.itemFooter}>
          <View style={styles.row}>
            <Gauge size={14} color={colors.onDarkMuted} />
            <Text style={styles.detail}>{item.mileage.toLocaleString()} km</Text>
          </View>
          <Text style={styles.customer}>{item.customer}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Vehículos</Text>
      </View>
      <FlatList
        data={mockVehicles}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon={Car}
            title="Sin vehículos"
            subtitle="Agrega tu primer vehículo"
          />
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
  itemCard: { padding: 16, gap: 10 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  iconContainer: { width: 40, height: 40, borderRadius: 10, backgroundColor: colors.lime + '20', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: '600', color: colors.onDark },
  plate: { fontSize: 13, color: colors.onDarkMuted },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detail: { fontSize: 13, color: colors.onDarkMuted },
  customer: { fontSize: 13, color: colors.onDarkMuted },
});