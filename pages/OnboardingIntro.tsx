import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import Logo from '@/components/Logo';
import OnboardingFooter from '@/components/OnboardingFooter';
import { Colors } from '@/constants/talentify';

export default function OnboardingIntro() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(false);
  const [dataAccess, setDataAccess] = useState(false);

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content}>
          <Header />
          <Text style={styles.text}>
            Com o Talentify você pode tudo! São diversas oportunidades para construir o seu futuro,
            tudo depende de você.
          </Text>
          <View style={styles.logoWrap}>
            <Logo />
          </View>
          <Text style={styles.subtitle}>
            Vamos começar! primeiramente aceite as permissões do aplicativo
          </Text>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Receber notificações do app</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ true: Colors.primary }}
            />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>
              permitir que o app tenha acesso a seus dados inseridos.
            </Text>
            <Switch
              value={dataAccess}
              onValueChange={setDataAccess}
              trackColor={{ true: Colors.primary }}
            />
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <OnboardingFooter
            step={0}
            showPrevious={false}
            onNext={() => router.push('/login-choice')}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, flexGrow: 1 },
  text: { fontSize: 14, lineHeight: 20, color: Colors.text, marginBottom: 20 },
  logoWrap: { alignItems: 'center', marginVertical: 30 },
  subtitle: { fontSize: 14, fontWeight: '600', marginBottom: 16, color: Colors.text },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 12,
  },
  toggleLabel: { flex: 1, fontSize: 13, color: Colors.text },
  footer: { paddingHorizontal: 20, paddingBottom: 16 },
});
