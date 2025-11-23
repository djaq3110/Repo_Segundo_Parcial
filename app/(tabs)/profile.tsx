import { StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil - Diego Jesús Acosta Quintana</Text>
      <View style={styles.separator} lightColor="#e38383" darkColor="rgba(79, 77, 28, 0.1)" />
      <Text style={styles.text}lightColor="#418d4aa8">Email: diegoquintana3110@gmail.com</Text>
      <Text style={styles.text}lightColor="#418d4aa8">Carrera: Ingenieria en Informática</Text>
      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 35,
    height: 1,
    width: '80%',
  },
});
