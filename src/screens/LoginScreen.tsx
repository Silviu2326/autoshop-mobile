import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useLogin } from '../hooks/useQueries';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { Mail, Lock } from 'lucide-react-native';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation<any>();
  const login = useLogin();

  const handleLogin = () => {
    if (!email || !password) return;
    login.mutate({ email, password });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        <Text style={styles.title}>AutoShop Pro</Text>
        <Text style={styles.subtitle}>Inicia sesión</Text>
        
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
        
        <Button
          title="Iniciar Sesión"
          onPress={handleLogin}
          loading={login.isPending}
          fullWidth
        />
        
        <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
          ¿No tienes cuenta? Regístrate
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, justifyContent: 'center', padding: 24, gap: 16 },
  title: { fontSize: 32, fontWeight: '700', color: colors.lime, textAlign: 'center' },
  subtitle: { fontSize: 16, color: colors.onDarkMuted, textAlign: 'center', marginBottom: 24 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: colors.hairlineViolet },
  input: { flex: 1, paddingVertical: 12, paddingHorizontal: 8, color: colors.onDark, fontSize: 16 },
  link: { color: colors.violet, textAlign: 'center', marginTop: 16 },
});
