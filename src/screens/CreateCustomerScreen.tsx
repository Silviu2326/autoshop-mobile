import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { User, Phone, Mail, MapPin } from 'lucide-react-native';

export function CreateCustomerScreen() {
  const navigation = useNavigation<any>();
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '', address: '' });

  const handleSubmit = () => {
    // Submit logic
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
        <Text style={styles.title}>Nuevo Cliente</Text>
        
        <Input
          icon={<User size={20} color={colors.onDarkMuted} />}
          placeholder="Nombre"
          value={form.firstName}
          onChange={(t: string) => setForm({ ...form, firstName: t })}
        />
        <Input
          icon={<User size={20} color={colors.onDarkMuted} />}
          placeholder="Apellido"
          value={form.lastName}
          onChange={(t: string) => setForm({ ...form, lastName: t })}
        />
        <Input
          icon={<Phone size={20} color={colors.onDarkMuted} />}
          placeholder="Teléfono"
          value={form.phone}
          onChange={(t: string) => setForm({ ...form, phone: t })}
          keyboardType="phone-pad"
        />
        <Input
          icon={<Mail size={20} color={colors.onDarkMuted} />}
          placeholder="Email"
          value={form.email}
          onChange={(t: string) => setForm({ ...form, email: t })}
          keyboardType="email-address"
        />
        <Input
          icon={<MapPin size={20} color={colors.onDarkMuted} />}
          placeholder="Dirección"
          value={form.address}
          onChange={(t: string) => setForm({ ...form, address: t })}
        />

        <Button title="Guardar Cliente" onPress={handleSubmit} fullWidth />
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