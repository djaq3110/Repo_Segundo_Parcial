import { StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}lightColor="#000000ff">Inicio - Diego Jesús Acosta Quintana</Text>
      <Text style={styles.text}lightColor="#451fdfff">Esta es mi pantalla de inicio</Text>
      <View style={styles.separator} lightColor="#df1f1fff" darkColor="rgba(79, 77, 28, 0.1)" />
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
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 35,
    height: 1,
    width: '80%',
  },
});
