import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { Package, FileText, MessageCircle, BarChart3, Settings, Car, ChevronRight } from 'lucide-react-native';

const menuItems = [
  { label: 'Inventario', icon: Package, screen: 'Inventory', color: colors.violet },
  { label: 'Facturas', icon: FileText, screen: 'Invoices', color: colors.electricBlue },
  { label: 'WhatsApp', icon: MessageCircle, screen: 'WhatsApp', color: colors.lime },
  { label: 'Analítica', icon: BarChart3, screen: 'Analytics', color: colors.pink },
  { label: 'Vehículos', icon: Car, screen: 'Vehicles', color: colors.warning },
  { label: 'Configuración', icon: Settings, screen: 'Settings', color: colors.onDarkMuted },
];

export function MoreScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Más Opciones</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.7}
          >
            <Card style={styles.menuCard}>
              <View style={styles.menuLeft}>
                <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                  <item.icon size={22} color={item.color} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <ChevronRight size={20} color={colors.onDarkFaint} />
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: colors.hairlineViolet },
  headerTitle: { fontSize: 20, fontWeight: '700', color: colors.onDark },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 12 },
  menuCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconContainer: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { fontSize: 16, fontWeight: '600', color: colors.onDark },
});