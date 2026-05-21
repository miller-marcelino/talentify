import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '@/constants/talentify';

type Props = {
  step: number;
  totalSteps?: number;
  onPrevious?: () => void;
  onNext?: () => void;
  showPrevious?: boolean;
};

export default function OnboardingFooter({
  step,
  totalSteps = 4,
  onPrevious,
  onNext,
  showPrevious = true,
}: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.nav}>
        {showPrevious ? (
          <TouchableOpacity onPress={onPrevious}>
            <Text style={styles.link}>{'<- anterior'}</Text>
          </TouchableOpacity>
        ) : (
          <View />
        )}
        <TouchableOpacity onPress={onNext}>
          <Text style={styles.link}>{'próximo ->'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.bar}>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <View
            key={i}
            style={[styles.segment, i <= step ? styles.segmentActive : styles.segmentInactive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 'auto', paddingTop: 16 },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  link: { fontSize: 14, color: Colors.blue, fontWeight: '500' },
  bar: { flexDirection: 'row', gap: 4, height: 4 },
  segment: { flex: 1, borderRadius: 2 },
  segmentActive: { backgroundColor: Colors.blue },
  segmentInactive: { backgroundColor: '#D0E4F7' },
});
