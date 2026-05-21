import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import OnboardingFooter from '@/components/OnboardingFooter';
import { Colors, Radius } from '@/constants/talentify';

type Option = 'login' | 'signup';

export default function LoginChoice() {
  const router = useRouter();
  const [selected, setSelected] = useState<Option>('login');

  const goNext = () => {
    if (selected === 'login') router.push('/login');
    else router.push('/signup');
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content}>
          <Header />
          <Text style={styles.question}>
            Como você quer iniciar seu cadastro? Selecione apenas uma opção.
          </Text>
          <View style={styles.options}>
            <OptionBox
              title="Fazer login"
              subtitle="Selecione"
              selected={selected === 'login'}
              onPress={() => setSelected('login')}
            />
            <OptionBox
              title="Criar nova conta"
              subtitle="Selecione"
              selected={selected === 'signup'}
              onPress={() => setSelected('signup')}
            />
          </View>
          <View style={styles.illustration}>
            <Ionicons name="phone-portrait-outline" size={80} color={Colors.primary} />
            <View style={styles.people}>
              <Ionicons name="people" size={48} color="#4ECDC4" />
            </View>
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <OnboardingFooter
            step={1}
            onPrevious={() => router.back()}
            onNext={goNext}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

function OptionBox({
  title,
  subtitle,
  selected,
  onPress,
}: {
  title: string;
  subtitle: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.option, selected && styles.optionSelected]}
      onPress={onPress}
      activeOpacity={0.8}>
      <Ionicons
        name={selected ? 'radio-button-on' : 'radio-button-off'}
        size={22}
        color={Colors.text}
      />
      <Text style={styles.optionTitle}>{title}</Text>
      <Text style={styles.optionSub}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, flexGrow: 1 },
  question: { fontSize: 15, fontWeight: '600', marginBottom: 20, color: Colors.text },
  options: { flexDirection: 'row', gap: 10 },
  option: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    padding: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: { borderColor: Colors.blue },
  optionTitle: { fontSize: 13, fontWeight: '700', marginTop: 8, textAlign: 'center' },
  optionSub: { fontSize: 11, color: Colors.textMuted, marginTop: 4 },
  illustration: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    height: 160,
  },
  people: { marginTop: -20 },
  footer: { paddingHorizontal: 20, paddingBottom: 16 },
});
