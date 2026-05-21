import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/talentify';

type Props = {
  title?: string;
  showIcons?: boolean;
  greenTitle?: boolean;
  onBack?: () => void;
};

export default function Header({
  title = 'Talentify',
  showIcons = false,
  greenTitle = false,
  onBack,
}: Props) {
  return (
    <View style={styles.row}>
      {onBack ? (
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
      ) : null}
      <Text style={[styles.title, greenTitle && styles.green]}>{title}</Text>
      {showIcons ? (
        <View style={styles.icons}>
          <Ionicons name="notifications-outline" size={22} color={Colors.text} />
          <Ionicons name="settings-outline" size={22} color={Colors.text} style={styles.iconGap} />
        </View>
      ) : (
        <View style={styles.spacer} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text, flex: 1 },
  green: { color: Colors.green },
  icons: { flexDirection: 'row', alignItems: 'center' },
  iconGap: { marginLeft: 12 },
  spacer: { width: 24 },
  backBtn: { marginRight: 8 },
});
