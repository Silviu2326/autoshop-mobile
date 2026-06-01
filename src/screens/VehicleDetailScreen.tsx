import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { Car, Calendar, Wrench, Gauge } from 'lucide-react-native';

export function VehicleDetailScreen() {
  const route = useRoute<any>();
  const vehicle = {
    id: route.params?.id || '1',
    make: 'Toyota',
    model: 'Corolla',
    year: 2020,
    plate: 'ABC-123',
    vin: '1HGBH41JXMN109186',
    mileage: 45000,
    color: 'Blanco',
    workOrders: [
      { id: '1', title: 'Cambio de aceite', date: '2024-01-15', total: 120 },
      { id: '2', title: 'Frenos delanteros', date: '2024-03-20', total: 350 },
    ],
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Car size={32} color={colors.lime} />
          </View>
          <Text style={styles.title}>{vehicle.make} {vehicle.model}</Text>
          <Text style={styles.subtitle}>{vehicle.year} • {vehicle.plate}</Text>
        </View>

        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Gauge size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Kilometraje</Text>
              <Text style={styles.value}>{vehicle.mileage.toLocaleString()} km</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Car size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>Color</Text>
              <Text style={styles.value}>{vehicle.color}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Calendar size={18} color={colors.violet} />
            <View>
              <Text style={styles.label}>VIN</Text>
              <Text style={styles.value}>{vehicle.vin}</Text>
            </View>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Historial de Órdenes</Text>
        <View style={styles.list}>
          {vehicle.workOrders.map((o) => (
            <Card key={o.id} style={styles.orderCard}>
              <View style={styles.orderRow}>
                <Wrench size={18} color={colors.violet} />
                <Text style={styles.orderTitle}>{o.title}</Text>
              </View>
              <View style={styles.orderFooter}>
                <Text style={styles.orderDate}>{o.date}</Text>
                <Text style={styles.orderTotal}>${o.total}</Text>
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  header: { alignItems: 'center', padding: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primaryDeep, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: colors.onDark },
  subtitle: { fontSize: 14, color: colors.onDarkMuted, marginTop: 4 },
  infoCard: { marginHorizontal: 16, padding: 16, gap: 14 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  label: { fontSize: 12, color: colors.onDarkMuted, marginBottom: 2 },
  value: { fontSize: 15, color: colors.onDark },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: colors.onDark, marginTop: 24, marginHorizontal: 16, marginBottom: 12 },
  list: { gap: 12, paddingHorizontal: 16, paddingBottom: 24 },
  orderCard: { padding: 14 },
  orderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  orderTitle: { fontSize: 15, fontWeight: '600', color: colors.onDark },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  orderDate: { fontSize: 13, color: colors.onDarkMuted },
  orderTotal: { fontSize: 15, fontWeight: '700', color: colors.lime },
});