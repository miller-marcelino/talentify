import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import UserBanner from '@/components/UserBanner';
import ReviewCard from '@/components/ReviewCard';
import BottomTabNav from '@/components/BottomTabNav';
import { Colors } from '@/constants/talentify';

export default function HomeReviews() {
  const router = useRouter();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Header greenTitle />
          <UserBanner />
          <Text style={styles.title}>Seu Currículo Vivo.</Text>
          <Text style={styles.subtitle}>Avaliações de empresas.</Text>
          <ReviewCard
            company="Nome da empresa"
            job="Trabalho da empresa"
            letter="A"
            rating={4}
          />
          <ReviewCard
            company="Nome da empresa"
            job="Trabalho da empresa"
            letter="B"
            rating={5}
          />
        </ScrollView>
        <BottomTabNav
          active="list"
          onPressList={() => router.push('/resume')}
          onPressHome={() => router.push('/home')}
          onPressLogout={() => router.push('/profile')}
        />
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, paddingBottom: 8 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.text, marginTop: 8 },
  subtitle: { fontSize: 14, color: Colors.textMuted, marginBottom: 16 },
});
