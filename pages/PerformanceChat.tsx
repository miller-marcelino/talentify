import { useEffect, useState } from 'react';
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
import ChatBubble from '@/components/ChatBubble';
import CustomButton from '@/components/CustomButton';
import { Colors, Radius } from '@/constants/talentify';

type ChatState = 'initial' | 'loading' | 'results';

const OPTIONS = [
  'Identificar melhorias',
  'Melhores empresas',
  'Sugerir melhorias',
];

const AI_RESULT =
  'Você aumentou suas avaliações no ramo de design em 23%, programação em 67% e edição de vídeo em 15%. Seu currículo foi renovado cerca de 6 vezes desde seu início na plataforma.';

export default function PerformanceChat() {
  const router = useRouter();
  const [state, setState] = useState<ChatState>('initial');
  const [userMessage, setUserMessage] = useState('');
  const [input, setInput] = useState('');

  const selectOption = (option: string) => {
    setUserMessage(option);
    setState('loading');
  };

  useEffect(() => {
    if (state !== 'loading') return;
    const timer = setTimeout(() => setState('results'), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe}>
        <Header title="Consulte seu desempenho!" onBack={() => router.back()} />
        <ScrollView contentContainerStyle={styles.chat} style={styles.chatScroll}>
          <ChatBubble message="Olá! Sou o assistente de Talentify. Conte-me exatamente o que precisa e eu irei lhe ajudar." />
          {state === 'initial' ? (
            <View style={styles.options}>
              {OPTIONS.map((opt) => (
                <CustomButton
                  key={opt}
                  title={opt}
                  onPress={() => selectOption(opt)}
                  style={styles.optionBtn}
                />
              ))}
            </View>
          ) : null}
          {userMessage ? <ChatBubble message={userMessage} isUser /> : null}
          {state === 'loading' ? (
            <Text style={styles.loading}>Analisando...</Text>
          ) : null}
          {state === 'results' ? (
            <>
              <ChatBubble message="Aqui estão todas as suas melhorias desde seu início! Se precisar de mais alguma coisa, estou no aguardo." />
              <ChatBubble message={AI_RESULT} />
            </>
          ) : null}
        </ScrollView>
        <View style={styles.inputBar}>
          <TouchableOpacity>
            <Ionicons name="camera" size={24} color={Colors.text} />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="próxima pergunta"
            value={input}
            onChangeText={setInput}
            placeholderTextColor={Colors.textMuted}
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, paddingHorizontal: 16 },
  chatScroll: { flex: 1 },
  chat: { paddingBottom: 16, flexGrow: 1 },
  options: { gap: 10, marginTop: 8 },
  optionBtn: { width: '100%' },
  loading: { fontSize: 14, color: Colors.textMuted, marginLeft: 8, marginBottom: 10 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 16,
    gap: 10,
  },
  input: { flex: 1, fontSize: 14, color: Colors.text },
});
