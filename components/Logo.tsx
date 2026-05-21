import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/talentify';

type Props = { size?: 'sm' | 'lg' };

export default function Logo({ size = 'lg' }: Props) {
  const large = size === 'lg';
  return (
    <View style={styles.wrap}>
      <View style={[styles.icon, large && styles.iconLg]}>
        <Text style={[styles.letter, large && styles.letterLg]}>T</Text>
      </View>
      <Text style={[styles.name, large && styles.nameLg]}>Talentify</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconLg: { width: 90, height: 90, borderRadius: 45 },
  letter: { fontSize: 28, fontWeight: '800', color: Colors.white },
  letterLg: { fontSize: 44 },
  name: { fontSize: 20, fontWeight: '700', color: Colors.text },
  nameLg: { fontSize: 26 },
});
