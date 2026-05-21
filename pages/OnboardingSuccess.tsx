import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import OnboardingFooter from '@/components/OnboardingFooter';
import { Colors } from '@/constants/talentify';

export default function OnboardingSuccess() {
  const router = useRouter();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <Header />
          <Text style={styles.title}>
            Tudo pronto! Agora você pode começar sua experiência no Talentify.
          </Text>
          <Text style={styles.sub}>Basta clicar em &apos;avançar&apos;.</Text>
        </View>
        <View style={styles.footer}>
          <OnboardingFooter
            step={3}
            onPrevious={() => router.back()}
            onNext={() => router.replace('/login')}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700', color: Colors.text, lineHeight: 26 },
  sub: { fontSize: 14, color: Colors.textMuted, marginTop: 12 },
  footer: { paddingHorizontal: 20, paddingBottom: 16 },
});
