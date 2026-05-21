import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius } from '@/constants/talentify';
import CustomButton from './CustomButton';

export type Job = {
  id: string;
  company: string;
  title: string;
  letter: string;
  requirements?: string[];
};

type Props = {
  job: Job;
  expanded: boolean;
  onPress: () => void;
  onAccept?: () => void;
  onReject?: () => void;
};

export default function JobCard({ job, expanded, onPress, onAccept, onReject }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.card, expanded && styles.cardExpanded]}>
      {expanded ? (
        <TouchableOpacity style={styles.close} onPress={onPress}>
          <Ionicons name="close" size={20} color={Colors.text} />
        </TouchableOpacity>
      ) : null}
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={styles.letter}>{job.letter}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.company}>{job.company}</Text>
          <Text style={styles.title}>Trabalho de {job.title}</Text>
        </View>
        <View style={styles.shapes}>
          <View style={[styles.shape, styles.square]} />
          <View style={[styles.shape, styles.triangle]} />
          <View style={[styles.shape, styles.circle]} />
        </View>
      </View>
      {expanded && job.requirements ? (
        <View style={styles.details}>
          {job.requirements.map((req, i) => (
            <Text key={i} style={styles.bullet}>
              • {req}
            </Text>
          ))}
          <View style={styles.actions}>
            <CustomButton title="aceitar" onPress={onAccept} style={styles.actionBtn} small />
            <CustomButton
              title="rejeitar"
              variant="outline"
              onPress={onReject}
              style={styles.actionBtn}
              small
            />
          </View>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: Radius.md,
    padding: 12,
    marginBottom: 10,
    backgroundColor: Colors.white,
  },
  cardExpanded: { paddingTop: 28 },
  close: { position: 'absolute', top: 8, right: 8, zIndex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  letter: { fontSize: 18, fontWeight: '700', color: Colors.text },
  info: { flex: 1 },
  company: { fontSize: 14, fontWeight: '700' },
  title: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  shapes: { flexDirection: 'row', gap: 4, alignItems: 'center' },
  shape: { width: 8, height: 8 },
  square: { backgroundColor: '#FF6B6B' },
  triangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#4ECDC4',
    backgroundColor: 'transparent',
  },
  circle: { borderRadius: 4, backgroundColor: '#FFE66D' },
  details: { marginTop: 12, borderTopWidth: 1, borderTopColor: '#EEE', paddingTop: 10 },
  bullet: { fontSize: 12, color: Colors.text, marginBottom: 4 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 10 },
  actionBtn: { flex: 1 },
});
