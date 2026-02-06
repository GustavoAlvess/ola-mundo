import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.estilotexto}>Seja bem-vindo!</Text>
      <Text style={styles.estilotexto}>Gustavo Alves</Text>
      
      <StatusBar style="auto" />
      <Image source={require('./assets/favicon.png')} style={{ width: 100, height: 100 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  estilotexto: {
    color: '#0051ff',
    fontSize: 20,
    fontWeight: 'bold',
    
  },
});

