import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { User, Car, Calendar, Clock, Wrench } from 'lucide-react-native';

export function CreateAppointmentScreen() {
  const navigation = useNavigation<any>();
  const [form, setForm] = useState({ customer: '', vehicle: '', date: '', time: '', serviceType: '' });

  const handleSubmit = () => {
    navigation.goBack();
  };

  const Input = ({ icon, placeholder, value, onChange, keyboardType = 'default' }: any) => (
    <View style={styles.inputContainer}>
      {icon}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.onDarkFaint}
        value={value}
        onChangeText={onChange}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Nueva Cita</Text>
        
        <Input
          icon={<User size={20} color={colors.onDarkMuted} />}
          placeholder="Cliente"
          value={form.customer}
          onChange={(t: string) => setForm({ ...form, customer: t })}
        />
        
        <Input
          icon={<Car size={20} color={colors.onDarkMuted} />}
          placeholder="Vehículo"
          value={form.vehicle}
          onChange={(t: string) => setForm({ ...form, vehicle: t })}
        />
        
        <Input
          icon={<Calendar size={20} color={colors.onDarkMuted} />}
          placeholder="Fecha (YYYY-MM-DD)"
          value={form.date}
          onChange={(t: string) => setForm({ ...form, date: t })}
        />
        
        <Input
          icon={<Clock size={20} color={colors.onDarkMuted} />}
          placeholder="Hora (HH:MM)"
          value={form.time}
          onChange={(t: string) => setForm({ ...form, time: t })}
        />
        
        <Input
          icon={<Wrench size={20} color={colors.onDarkMuted} />}
          placeholder="Tipo de servicio"
          value={form.serviceType}
          onChange={(t: string) => setForm({ ...form, serviceType: t })}
        />

        <Button title="Programar Cita" onPress={handleSubmit} fullWidth />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 16, gap: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.onDark, marginBottom: 16 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: colors.hairlineViolet },
  input: { flex: 1, paddingVertical: 12, paddingHorizontal: 8, color: colors.onDark, fontSize: 16 },
});