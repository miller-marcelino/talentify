import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius } from '@/constants/talentify';

type Props = {
  company: string;
  job: string;
  letter: string;
  rating?: number;
};

export default function ReviewCard({ company, job, letter, rating = 4 }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.avatar}>
          <Text style={styles.letter}>{letter}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.company}>{company}</Text>
          <Text style={styles.job}>{job}</Text>
        </View>
        <View style={styles.shapes}>
          <Ionicons name="triangle" size={10} color="#FF6B6B" />
          <Ionicons name="square" size={10} color="#4ECDC4" />
          <Ionicons name="ellipse" size={10} color="#FFE66D" />
        </View>
      </View>
      <View style={styles.stars}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Ionicons
            key={i}
            name={i < rating ? 'star' : 'star-outline'}
            size={18}
            color={Colors.text}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.md,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  letter: { fontSize: 18, fontWeight: '700' },
  info: { flex: 1 },
  company: { fontSize: 14, fontWeight: '700' },
  job: { fontSize: 12, color: Colors.textMuted },
  shapes: { flexDirection: 'row', gap: 4 },
  stars: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    padding: 10,
    gap: 4,
    justifyContent: 'center',
  },
});
