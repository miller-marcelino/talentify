import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius } from '@/constants/talentify';

export default function UserBanner() {
  return (
    <View style={styles.banner}>
      <View style={styles.avatar}>
        <Ionicons name="person" size={18} color={Colors.white} />
      </View>
      <View>
        <Text style={styles.name}>usuário</Text>
        <Text style={styles.role}>trabalhador</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.pill,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginBottom: 12,
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 14, fontWeight: '700', color: Colors.text },
  role: { fontSize: 12, color: Colors.text },
});
