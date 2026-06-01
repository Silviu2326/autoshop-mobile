import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { User, Car, FileText, Plus, Trash2 } from 'lucide-react-native';

export function CreateWorkOrderScreen() {
  const navigation = useNavigation<any>();
  const [form, setForm] = useState({ customer: '', vehicle: '', description: '' });
  const [items, setItems] = useState([{ description: '', quantity: 1, unitPrice: 0 }]);

  const addItem = () => setItems([...items, { description: '', quantity: 1, unitPrice: 0 }]);
  const removeItem = (i: number) => setItems(items.filter((_, idx) => idx !== i));
  const updateItem = (i: number, field: string, value: any) => {
    const next = [...items];
    next[i] = { ...next[i], [field]: value };
    setItems(next);
  };

  const total = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

  const handleSubmit = () => {
    navigation.goBack();
  };

  const Input = ({ icon, placeholder, value, onChange, keyboardType = 'default', multiline = false }: any) => (
    <View style={[styles.inputContainer, multiline && styles.multiline]}>
      {icon}
      <TextInput
        style={[styles.input, multiline && styles.multilineInput]}
        placeholder={placeholder}
        placeholderTextColor={colors.onDarkFaint}
        value={value}
        onChangeText={onChange}
        keyboardType={keyboardType}
        autoCapitalize="none"
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Nueva Orden de Trabajo</Text>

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
          icon={<FileText size={20} color={colors.onDarkMuted} />}
          placeholder="Descripción del trabajo"
          value={form.description}
          onChange={(t: string) => setForm({ ...form, description: t })}
          multiline
        />

        <Text style={styles.sectionTitle}>Items</Text>
        {items.map((item, i) => (
          <Card key={i} style={styles.itemCard}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemIndex}>Item {i + 1}</Text>
              <TouchableOpacity onPress={() => removeItem(i)}>
                <Trash2 size={18} color={colors.pink} />
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.itemInput}
              placeholder="Descripción"
              placeholderTextColor={colors.onDarkFaint}
              value={item.description}
              onChangeText={(t) => updateItem(i, 'description', t)}
            />
            <View style={styles.itemRow}>
              <TextInput
                style={[styles.itemInput, styles.half]}
                placeholder="Cantidad"
                placeholderTextColor={colors.onDarkFaint}
                value={String(item.quantity)}
                onChangeText={(t) => updateItem(i, 'quantity', Number(t) || 0)}
                keyboardType="numeric"
              />
              <TextInput
                style={[styles.itemInput, styles.half]}
                placeholder="Precio"
                placeholderTextColor={colors.onDarkFaint}
                value={String(item.unitPrice)}
                onChangeText={(t) => updateItem(i, 'unitPrice', Number(t) || 0)}
                keyboardType="decimal-pad"
              />
            </View>
          </Card>
        ))}

        <Button title="Agregar Item" variant="secondary" onPress={addItem} icon={<Plus size={16} color={colors.onDark} />} />

        <Card style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
        </Card>

        <Button title="Crear Orden" onPress={handleSubmit} fullWidth />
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
  multiline: { alignItems: 'flex-start', paddingVertical: 8 },
  multilineInput: { height: 80, textAlignVertical: 'top' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: colors.onDark, marginTop: 8 },
  itemCard: { padding: 14, gap: 8 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemIndex: { fontSize: 14, fontWeight: '600', color: colors.onDarkMuted },
  itemInput: { backgroundColor: colors.background, borderRadius: 6, padding: 10, color: colors.onDark, borderWidth: 1, borderColor: colors.hairlineViolet },
  itemRow: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  totalCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  totalLabel: { fontSize: 18, fontWeight: '600', color: colors.onDark },
  totalValue: { fontSize: 22, fontWeight: '700', color: colors.lime },
});