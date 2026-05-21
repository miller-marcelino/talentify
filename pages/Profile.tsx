import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import GradientBackground from '@/components/GradientBackground';
import Header from '@/components/Header';
import SettingsItem from '@/components/SettingsItem';
import CustomButton from '@/components/CustomButton';
import ConfirmationModal from '@/components/ConfirmationModal';
import BottomTabNav from '@/components/BottomTabNav';
import { Colors, Radius } from '@/constants/talentify';

export default function Profile() {
  const router = useRouter();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    setShowLogout(false);
    router.replace('/');
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Header showIcons />
          <View style={styles.userCard}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={36} color={Colors.white} />
            </View>
            <Text style={styles.greeting}>Olá, usuário</Text>
          </View>
          <View style={styles.menuCard}>
            <Text style={styles.menuTitle}>Perfil e ajustes</Text>
            <SettingsItem icon="person-outline" label="Minha conta" />
            <SettingsItem icon="lock-closed-outline" label="Privacidade" />
            <SettingsItem icon="information-circle-outline" label="Sobre o aplicativo" />
            <CustomButton
              title="Sair do aplicativo"
              onPress={() => setShowLogout(true)}
              style={styles.logoutBtn}
              small
            />
          </View>
        </ScrollView>
        <BottomTabNav
          active="logout"
          onPressList={() => router.push('/reviews')}
          onPressHome={() => router.push('/home')}
          onPressLogout={() => {}}
        />
        <ConfirmationModal
          visible={showLogout}
          onConfirm={handleLogout}
          onCancel={() => setShowLogout(false)}
        />
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, paddingBottom: 8 },
  userCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  greeting: { fontSize: 18, fontWeight: '700', color: Colors.text },
  menuCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: 20,
  },
  menuTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8, color: Colors.text },
  logoutBtn: { marginTop: 12, alignSelf: 'flex-start' },
});
