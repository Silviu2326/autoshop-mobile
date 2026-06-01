import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { TrendingUp, DollarSign, Wrench, Users, Calendar, AlertTriangle } from 'lucide-react-native';

const kpiData = [
  { label: 'Ingresos del Mes', value: '$24,580', change: '+12%', icon: DollarSign, color: colors.lime },
  { label: 'Órdenes Completadas', value: '48', change: '+8%', icon: Wrench, color: colors.violet },
  { label: 'Nuevos Clientes', value: '12', change: '+3%', icon: Users, color: colors.electricBlue },
  { label: 'Citas Programadas', value: '24', change: '-2%', icon: Calendar, color: colors.warning },
];

const alerts = [
  { title: 'Stock bajo: Filtros de aceite', severity: 'warning' },
  { title: 'Revisión pendiente: WO-003', severity: 'info' },
];

export function AnalyticsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Analítica</Text>

        <View style={styles.kpiGrid}>
          {kpiData.map((kpi, i) => (
            <Card key={i} style={styles.kpiCard}>
              <kpi.icon size={24} color={kpi.color} />
              <Text style={styles.kpiValue}>{kpi.value}</Text>
              <Text style={styles.kpiLabel}>{kpi.label}</Text>
              <Text style={[styles.kpiChange, { color: kpi.change.startsWith('+') ? colors.lime : colors.pink }]}>
                {kpi.change}
              </Text>
            </Card>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Alertas</Text>
        {alerts.map((alert, i) => (
          <Card
            key={i}
            style={[
              styles.alertCard,
              alert.severity === 'warning' ? styles.warningCard : {}
            ]}
          >
            <View style={styles.alertRow}>
              <AlertTriangle size={18} color={alert.severity === 'warning' ? colors.warning : colors.electricBlue} />
              <Text style={styles.alertText}>{alert.title}</Text>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 16 },
  title: { fontSize: 24, fontWeight: '700', color: colors.onDark, marginBottom: 8 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  kpiCard: { width: '47%', padding: 16, alignItems: 'center', gap: 8 },
  kpiValue: { fontSize: 22, fontWeight: '700', color: colors.onDark },
  kpiLabel: { fontSize: 12, color: colors.onDarkMuted, textAlign: 'center' },
  kpiChange: { fontSize: 14, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: colors.onDark, marginTop: 8 },
  alertCard: { padding: 14 },
  warningCard: { borderColor: colors.warning + '40' },
  alertRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  alertText: { fontSize: 14, color: colors.onDark },
});
