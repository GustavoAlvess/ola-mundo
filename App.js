import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <StatusBar style="light-content" />
      <View style={styles.container}>
        {/* Header com gradiente visual */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Bem-vindo!</Text>
          <Text style={styles.subtitle}>Conheça nosso portfólio</Text>
        </View>

        {/* Card de Perfil */}
        <View style={styles.profileCard}>
          <Image 
            source={require('./assets/favicon.png')} 
            style={styles.profileImage}
          />
          <Text style={styles.nameText}>Gustavo Alves</Text>
          <Text style={styles.roleText}>Desenvolvedor Full Stack</Text>
        </View>

        {/* Seção de Time/Clube */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Meu Time</Text>
          <View style={styles.teamCard}>
            <Image
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/pt/b/b4/Corinthians_simbolo.png' }}
              style={styles.teamImage}
            />
            <View style={styles.teamInfo}>
              <Text style={styles.teamName}>Corinthians</Text>
              <Text style={styles.teamDescription}>Paixão e Tradição</Text>
            </View>
          </View>
        </View>

        {/* Seção de Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Competências</Text>
          <View style={styles.skillsContainer}>
            <View style={styles.skillBadge}>
              <Text style={styles.skillText}>React Native</Text>
            </View>
            <View style={styles.skillBadge}>
              <Text style={styles.skillText}>JavaScript</Text>
            </View>
            <View style={styles.skillBadge}>
              <Text style={styles.skillText}>Expo</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#0051ff',
  },
  nameText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  roleText: {
    fontSize: 16,
    color: '#0051ff',
    fontWeight: '600',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 15,
  },
  teamCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },
  teamImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  teamDescription: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  skillBadge: {
    backgroundColor: '#0051ff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  skillText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

