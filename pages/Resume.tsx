import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import GradientBackground from '@/components/GradientBackground';
import BottomTabNav from '@/components/BottomTabNav';
import { Colors, Radius } from '@/constants/talentify';

export default function Resume() {
  const router = useRouter();

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Seu currículo</Text>
            <TouchableOpacity>
              <Ionicons name="pencil" size={20} color={Colors.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.card}>
            <Text style={styles.name}>Nome Completo</Text>
            <InfoRow icon="location-outline" text="Cidade, Estado" />
            <InfoRow icon="call-outline" text="(00) 00000-0000" />
            <InfoRow icon="mail-outline" text="email@exemplo.com" />
            <Section title="Objetivo" text="Busco oportunidades para crescer profissionalmente..." />
            <Section
              title="Formação"
              text="Instituição — Curso\nAno de conclusão: 2024"
            />
            <Section
              title="Experiências"
              text="Empresa — Cargo\nPeríodo: 2022 - 2024"
            />
            <Text style={styles.skills}>
              Atendimento ao público • Uso de ferramentas digitais • Trabalho em equipe
            </Text>
          </View>
          <TouchableOpacity
            style={styles.chatLink}
            onPress={() => router.push('/performance-chat')}>
            <Text style={styles.chatLinkText}>Consultar desempenho com IA →</Text>
          </TouchableOpacity>
        </ScrollView>
        <BottomTabNav
          active="list"
          onPressList={() => {}}
          onPressHome={() => router.push('/home')}
          onPressLogout={() => router.push('/profile')}
        />
      </SafeAreaView>
    </GradientBackground>
  );
}

function InfoRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={16} color={Colors.textMuted} />
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
}

function Section({ title, text }: { title: string; text: string }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, paddingBottom: 8 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 20, fontWeight: '700', color: Colors.text },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  name: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  infoText: { fontSize: 13, color: Colors.textMuted },
  section: { marginTop: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  sectionText: { fontSize: 13, color: Colors.text, lineHeight: 20 },
  skills: { fontSize: 12, color: Colors.textMuted, marginTop: 16, lineHeight: 18 },
  chatLink: { marginTop: 20, alignItems: 'center' },
  chatLinkText: { color: Colors.blue, fontWeight: '600', fontSize: 14 },
});
