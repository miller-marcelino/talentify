import { StyleSheet, Text, View } from 'react-native';
import { Colors, Radius } from '@/constants/talentify';

type Props = {
  message: string;
  isUser?: boolean;
};

export default function ChatBubble({ message, isUser }: Props) {
  return (
    <View style={[styles.wrap, isUser && styles.wrapUser]}>
      <View style={[styles.bubble, isUser && styles.bubbleUser]}>
        <Text style={styles.text}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'flex-start', marginBottom: 10 },
  wrapUser: { alignItems: 'flex-end' },
  bubble: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: 14,
    maxWidth: '85%',
  },
  bubbleUser: { borderBottomRightRadius: 4 },
  text: { fontSize: 14, color: Colors.text, lineHeight: 20 },
});
