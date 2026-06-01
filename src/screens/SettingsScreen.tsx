import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { Bell, Moon, Globe, LogOut, ChevronRight } from 'lucide-react-native';
import { useState } from 'react';

export function SettingsScreen() {
  const navigation = useNavigation<any>();
  const logout = useAuthStore((s) => s.logout);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = async () => {
    await logout();
    navigation.navigate('Login');
  };

  const SettingRow = ({ icon, label, value, onToggle }: any) => (
    <View style={styles.settingRow}>
      <View style={styles.settingLeft}>
        {icon}
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      {onToggle ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: colors.onDarkFaint, true: colors.violet }}
          thumbColor={value ? colors.lime : colors.onDarkMuted}
        />
      ) : (
        <ChevronRight size={20} color={colors.onDarkFaint} />
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Configuración</Text>

        <Card style={styles.section}>
          <SettingRow
            icon={<Bell size={20} color={colors.violet} />}
            label="Notificaciones"
            value={notifications}
            onToggle={setNotifications}
          />
          <View style={styles.divider} />
          <SettingRow
            icon={<Moon size={20} color={colors.violet} />}
            label="Modo Oscuro"
            value={darkMode}
            onToggle={setDarkMode}
          />
        </Card>

        <View style={styles.logoutContainer}>
          <Button
            title="Cerrar Sesión"
            onPress={handleLogout}
            variant="danger"
            icon={<LogOut size={18} color={colors.onDark} />}
            fullWidth
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 16 },
  title: { fontSize: 24, fontWeight: '700', color: colors.onDark, marginBottom: 8 },
  section: { padding: 16 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingLabel: { fontSize: 16, color: colors.onDark },
  divider: { height: 1, backgroundColor: colors.hairlineViolet },
  logoutContainer: { marginTop: 24 },
});