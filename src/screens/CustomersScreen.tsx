import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { Loading } from '../components/Loading';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { Users, Plus, Search, Phone, Mail, ChevronRight } from 'lucide-react-native';

const mockCustomers = [
  { id: '1', firstName: 'Juan', lastName: 'Pérez', phone: '555-0101', email: 'juan@email.com', vehicles: 2 },
  { id: '2', firstName: 'María', lastName: 'López', phone: '555-0102', email: 'maria@email.com', vehicles: 1 },
  { id: '3', firstName: 'Carlos', lastName: 'Ruiz', phone: '555-0103', email: 'carlos@email.com', vehicles: 3 },
];

export function CustomersScreen() {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState('');
  
  const filtered = mockCustomers.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const renderItem = ({ item }: { item: typeof mockCustomers[0] }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('CustomerDetail', { id: item.id })}
      activeOpacity={0.7}
    >
      <Card style={styles.itemCard}>
        <View style={styles.itemHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.firstName[0]}{item.lastName[0]}</Text>
          </View>
          <View style={styles.itemInfo}>
            <Text style={styles.name}>{item.firstName} {item.lastName}</Text>
            <View style={styles.row}>
              <Phone size={14} color={colors.onDarkMuted} />
              <Text style={styles.detail}>{item.phone}</Text>
            </View>
            <View style={styles.row}>
              <Mail size={14} color={colors.onDarkMuted} />
              <Text style={styles.detail}>{item.email}</Text>
            </View>
          </View>
          <ChevronRight size={20} color={colors.onDarkFaint} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Clientes</Text>
        <Button
          title="Nuevo"
          onPress={() => navigation.navigate('CreateCustomer')}
          icon={<Plus size={16} color={colors.onDark} />}
          size="sm"
        />
      </View>
      
      <View style={styles.searchContainer}>
        <Search size={18} color={colors.onDarkMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar cliente..."
          placeholderTextColor={colors.onDarkFaint}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <EmptyState
            icon={Users}
            title="Sin clientes"
            subtitle="Agrega tu primer cliente"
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
  searchContainer: { flexDirection: 'row', alignItems: 'center', margin: 16, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.surface, borderRadius: 8, borderWidth: 1, borderColor: colors.hairlineViolet },
  searchInput: { flex: 1, marginLeft: 8, color: colors.onDark, fontSize: 14 },
  list: { padding: 16, gap: 12 },
  separator: { height: 8 },
  itemCard: { padding: 16 },
  itemHeader: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primaryDeep, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.onDark, fontWeight: '700', fontSize: 16 },
  itemInfo: { flex: 1, marginLeft: 12, gap: 4 },
  name: { fontSize: 16, fontWeight: '600', color: colors.onDark },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detail: { fontSize: 13, color: colors.onDarkMuted },
});