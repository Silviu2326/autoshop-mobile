import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { User, Phone, Mail, MapPin, Car } from 'lucide-react-native';

export function CustomerDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [activeTab, setActiveTab] = useState('info');
  
  // Mock customer data
  const customer = {
    id: route.params?.id || '1',
    firstName: 'Juan',
    lastName: 'Pérez',
    phone: '555-0101',
    email: 'juan@email.com',
    address: 'Av. Principal 123',
    vehicles: [
      { id: '1', make: 'Toyota', model: 'Corolla', year: 2020, plate: 'ABC-123' },
    ],
    workOrders: [
      { id: '1', title: 'Cambio de aceite', date: '2024-01-15', total: 120 },
    ],
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{customer.firstName[0]}{customer.lastName[0]}</Text>
          </View>
          <Text style={styles.name}>{customer.firstName} {customer.lastName}</Text>
        </View>

        <View style={styles.tabs}>
          {['info', 'vehicles', 'orders'].map((tab) => (
            <Button
              key={tab}
              title={tab === 'info' ? 'Info' : tab === 'vehicles' ? 'Vehículos' : 'Órdenes'}
              onPress={() => setActiveTab(tab)}
              variant={activeTab === tab ? 'primary' : 'ghost'}
              size="sm"
            />
          ))}
        </View>

        {activeTab === 'info' && (
          <Card style={styles.card}>
            <View style={styles.infoRow}>
              <Phone size={18} color={colors.violet} />
              <View>
                <Text style={styles.label}>Teléfono</Text>
                <Text style={styles.value}>{customer.phone}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Mail size={18} color={colors.violet} />
              <View>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{customer.email}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <MapPin size={18} color={colors.violet} />
              <View>
                <Text style={styles.label}>Dirección</Text>
                <Text style={styles.value}>{customer.address}</Text>
              </View>
            </View>
          </Card>
        )}

        {activeTab === 'vehicles' && (
          <View style={styles.list}>
            {customer.vehicles.map((v) => (
              <Card key={v.id} style={styles.card}>
                <View style={styles.vehicleHeader}>
                  <Car size={20} color={colors.lime} />
                  <Text style={styles.vehicleTitle}>{v.make} {v.model} ({v.year})</Text>
                </View>
                <Text style={styles.plate}>Placa: {v.plate}</Text>
              </Card>
            ))}
          </View>
        )}

        {activeTab === 'orders' && (
          <View style={styles.list}>
            {customer.workOrders.map((o) => (
              <Card key={o.id} style={styles.card}>
                <Text style={styles.orderTitle}>{o.title}</Text>
                <View style={styles.orderFooter}>
                  <Text style={styles.date}>{o.date}</Text>
                  <Text style={styles.total}>${o.total}</Text>
                </View>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  header: { alignItems: 'center', padding: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primaryDeep, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: '700', color: colors.onDark },
  name: { fontSize: 22, fontWeight: '700', color: colors.onDark },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 16 },
  card: { marginHorizontal: 16, marginBottom: 12, padding: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 16 },
  label: { fontSize: 12, color: colors.onDarkMuted, marginBottom: 2 },
  value: { fontSize: 16, color: colors.onDark },
  list: { gap: 12, paddingHorizontal: 16 },
  vehicleHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  vehicleTitle: { fontSize: 16, fontWeight: '600', color: colors.onDark },
  plate: { fontSize: 14, color: colors.onDarkMuted },
  orderTitle: { fontSize: 16, fontWeight: '600', color: colors.onDark, marginBottom: 8 },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  date: { fontSize: 13, color: colors.onDarkMuted },
  total: { fontSize: 16, fontWeight: '700', color: colors.lime },
});