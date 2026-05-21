import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/talentify';

export type TabKey = 'list' | 'home' | 'logout';

type Props = {
  active: TabKey;
  onPressList?: () => void;
  onPressHome?: () => void;
  onPressLogout?: () => void;
};

export default function BottomTabNav({
  active,
  onPressList,
  onPressHome,
  onPressLogout,
}: Props) {
  return (
    <View style={styles.bar}>
      <TouchableOpacity onPress={onPressList} style={styles.btn}>
        <Ionicons
          name="list"
          size={26}
          color={active === 'list' ? Colors.green : Colors.textMuted}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={onPressHome} style={styles.btn}>
        <Ionicons
          name="home"
          size={26}
          color={active === 'home' ? Colors.green : Colors.textMuted}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={onPressLogout} style={styles.btn}>
        <Ionicons
          name="log-out-outline"
          size={26}
          color={active === 'logout' ? Colors.green : Colors.textMuted}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  btn: { padding: 8 },
});
