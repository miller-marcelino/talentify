import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import UserBanner from '@/components/UserBanner';
import JobCard, { Job } from '@/components/JobCard';
import BottomTabNav from '@/components/BottomTabNav';
import { Colors, Radius } from '@/constants/talentify';

const JOBS: Job[] = [
  {
    id: '1',
    company: 'Nome da empresa',
    title: 'programação',
    letter: 'A',
    requirements: [
      'Ter concluído o Ensino Médio',
      'Conhecimento em lógica de programação',
      'Disponibilidade para trabalho remoto',
    ],
  },
  { id: '2', company: 'Nome da empresa', title: 'designer', letter: 'B' },
  { id: '3', company: 'Nome da empresa', title: 'Game Developer', letter: 'C' },
  { id: '4', company: 'Nome da empresa', title: 'edição de vídeo', letter: 'D' },
];

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = JOBS.filter(
    (j) =>
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Header greenTitle />
          <UserBanner />
          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Ionicons name="search" size={18} color={Colors.textMuted} />
              <TextInput
                style={styles.searchInput}
                placeholder="Pesquisar empresas"
                value={search}
                onChangeText={setSearch}
                placeholderTextColor={Colors.textMuted}
              />
            </View>
            <TouchableOpacity style={styles.filterBtn}>
              <Ionicons name="options-outline" size={22} color={Colors.text} />
            </TouchableOpacity>
          </View>
          <Text style={styles.section}>recomendadas para você</Text>
          {filtered.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              expanded={expandedId === job.id}
              onPress={() => setExpandedId(expandedId === job.id ? null : job.id)}
              onAccept={() => setExpandedId(null)}
              onReject={() => setExpandedId(null)}
            />
          ))}
          <View style={styles.pagination}>
            {['1', '2', '3', '...', '67', '68'].map((p, i) => (
              <Text key={i} style={[styles.page, p === '1' && styles.pageActive]}>
                {p}
              </Text>
            ))}
          </View>
        </ScrollView>
        <BottomTabNav
          active="home"
          onPressList={() => router.push('/reviews')}
          onPressHome={() => {}}
          onPressLogout={() => router.push('/profile')}
        />
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, paddingBottom: 8 },
  searchRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    gap: 8,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 14 },
  filterBtn: {
    backgroundColor: Colors.white,
    borderRadius: Radius.pill,
    padding: 10,
    justifyContent: 'center',
  },
  section: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    color: Colors.text,
    textTransform: 'lowercase',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    marginBottom: 8,
  },
  page: { fontSize: 13, color: Colors.textMuted },
  pageActive: { fontWeight: '700', color: Colors.blue },
});
