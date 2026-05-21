import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import InputField from '@/components/InputField';
import CustomButton from '@/components/CustomButton';
import OnboardingFooter from '@/components/OnboardingFooter';

export default function SignupForm() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cpf, setCpf] = useState('');

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content}>
          <Header />
          <Text style={styles.heading}>
            Olá! Vamos iniciar seu cadastro. Insira seus dados abaixo.
          </Text>
          <InputField
            label="Nome Completo"
            placeholder="Insira seu nome completo"
            value={nome}
            onChangeText={setNome}
          />
          <InputField
            label="Email"
            placeholder="Insira seu email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <InputField
            label="Número de telefone"
            placeholder="ex: 81980430974"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
          />
          <InputField
            label="CPF"
            placeholder="Insira seu CPF"
            value={cpf}
            onChangeText={setCpf}
            keyboardType="numeric"
          />
          <CustomButton
            title="Continuar"
            variant="black"
            onPress={() => router.push('/onboarding-success')}
            style={styles.submit}
          />
        </ScrollView>
        <View style={styles.footer}>
          <OnboardingFooter
            step={2}
            onPrevious={() => router.back()}
            onNext={() => router.push('/onboarding-success')}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, flexGrow: 1 },
  heading: { fontSize: 15, fontWeight: '600', marginBottom: 20 },
  submit: { marginTop: 8 },
  footer: { paddingHorizontal: 20, paddingBottom: 16 },
});
