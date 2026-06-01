import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useRegister } from '../hooks/useQueries';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { User, Mail, Lock, Building2 } from 'lucide-react-native';

export function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [shopName, setShopName] = useState('');
  const navigation = useNavigation<any>();
  const register = useRegister();

  const handleRegister = () => {
    if (!name || !email || !password || !shopName) return;
    register.mutate({ name, email, password, shopName }, {
      onSuccess: () => {
        navigation.navigate('Login');
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboard}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>AutoShop Pro</Text>
          <Text style={styles.subtitle}>Crear cuenta</Text>

          <View style={styles.inputContainer}>
            <User size={20} color={colors.onDarkMuted} />
            <TextInput
              style={styles.input}
              placeholder="Nombre completo"
              placeholderTextColor={colors.onDarkFaint}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          <View style={styles.inputContainer}>
            <Mail size={20} color={colors.onDarkMuted} />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={colors.onDarkFaint}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputContainer}>
            <Lock size={20} color={colors.onDarkMuted} />
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              placeholderTextColor={colors.onDarkFaint}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Building2 size={20} color={colors.onDarkMuted} />
            <TextInput
              style={styles.input}
              placeholder="Nombre del taller"
              placeholderTextColor={colors.onDarkFaint}
              value={shopName}
              onChangeText={setShopName}
              autoCapitalize="words"
            />
          </View>

          <Button
            title="Registrarse"
            onPress={handleRegister}
            loading={register.isPending}
            fullWidth
          />

          <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
            ¿Ya tienes cuenta? Inicia sesión
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  keyboard: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { fontSize: 32, fontWeight: '700', color: colors.lime, textAlign: 'center' },
  subtitle: { fontSize: 16, color: colors.onDarkMuted, textAlign: 'center', marginBottom: 24 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: colors.hairlineViolet },
  input: { flex: 1, paddingVertical: 12, paddingHorizontal: 8, color: colors.onDark, fontSize: 16 },
  link: { color: colors.violet, textAlign: 'center', marginTop: 16 },
});
