import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '@/constants/talentify';

type Props = {
  visible: boolean;
  message?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmationModal({
  visible,
  message = 'Você tem certeza que deseja sair do aplicativo?',
  onConfirm,
  onCancel,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.btn} onPress={onConfirm}>
              <Text style={styles.btnText}>Sim</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnNo]} onPress={onCancel}>
              <Text style={styles.btnText}>Não</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.modalOverlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  box: {
    backgroundColor: '#555',
    borderRadius: Radius.md,
    padding: 24,
    width: '100%',
    maxWidth: 320,
  },
  message: { color: Colors.white, fontSize: 15, textAlign: 'center', marginBottom: 20 },
  actions: { flexDirection: 'row', justifyContent: 'center', gap: 16 },
  btn: {
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: Radius.sm,
  },
  btnNo: { backgroundColor: '#888' },
  btnText: { fontWeight: '700', color: Colors.text },
});
