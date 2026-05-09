import { View, Text, StyleSheet,} from 'react-native'
import React, {useState} from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './estilos-globales';
import { StatusBar } from 'expo-status-bar';
import Boton from './Boton';

export default function App() {
  const [contador , setContador] = useState(0)
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.fuente}>{contador}</Text>
        <StatusBar
          style='dark'
          hidden={false}
          animated
        />
        <Boton
          texto='+1'
          presionar={() => setContador(contador + 1)}
          posicion='derecha'
          />
        <Boton
          texto='Reset'
          presionar={() => setContador(0)}
          posicion= 'izquierda'
          />
          
      </SafeAreaView>
    </SafeAreaProvider>
  );
}



