import { StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors, Radius } from '@/constants/talentify';

type Variant = 'yellow' | 'black' | 'outline';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  style?: ViewStyle;
  small?: boolean;
};

export default function CustomButton({
  title,
  onPress,
  variant = 'yellow',
  style,
  small,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.base,
        small && styles.small,
        variant === 'yellow' && styles.yellow,
        variant === 'black' && styles.black,
        variant === 'outline' && styles.outline,
        style,
      ]}>
      <Text
        style={[
          styles.text,
          variant === 'black' && styles.textWhite,
          variant === 'outline' && styles.textDark,
        ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.pill,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  small: { paddingVertical: 10, paddingHorizontal: 16 },
  yellow: { backgroundColor: Colors.primary },
  black: { backgroundColor: Colors.black },
  outline: { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.border },
  text: { fontSize: 15, fontWeight: '700', color: Colors.text },
  textWhite: { color: Colors.white },
  textDark: { color: Colors.text },
});
