import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/components/GradientBackground';
import Logo from '@/components/Logo';
import CustomButton from '@/components/CustomButton';
import { Colors, Radius } from '@/constants/talentify';

export default function Login() {
  const router = useRouter();
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <View style={styles.logoWrap}>
            <Logo />
          </View>
          <View style={styles.formBox}>
            <Text style={styles.label}>Login:</Text>
            <TextInput
              style={styles.input}
              value={login}
              onChangeText={setLogin}
              autoCapitalize="none"
            />
            <Text style={styles.label}>Senha:</Text>
            <TextInput
              style={styles.input}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />
          </View>
          <CustomButton title="ENTRAR" onPress={() => router.replace('/home')} style={styles.btn} />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  logoWrap: { alignItems: 'center', marginBottom: 40 },
  formBox: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: 20,
    marginBottom: 24,
  },
  label: { fontSize: 15, fontWeight: '700', marginBottom: 6, color: Colors.text },
  input: {
    backgroundColor: Colors.white,
    borderRadius: Radius.sm,
    padding: 12,
    marginBottom: 14,
    fontSize: 14,
  },
  btn: { width: '100%' },
});
