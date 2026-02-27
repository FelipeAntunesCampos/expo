import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const reset = () => setContador(0);
  const decrementar = () => setContador(contador - 1);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <Text style={styles.titulo}>Contador Profissional</Text>
      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity 
          style={[styles.botaoBase, styles.botaoMenos]} 
          onPress={decrementar}
        >
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botaoBase, styles.botaoReset]} 
          onPress={reset}
        >
          <Text style={[styles.textoBotao, { fontSize: 14 }]}>RESET</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botaoBase, styles.botaoMais]} 
          onPress={incrementar}
        >
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 14,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  numero: {
    fontSize: 110,
    fontWeight: '800',
    color: '#f8fafc',
    marginVertical: 10,
  },
  linhaDeBotoes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    gap: 16,
  },
  botaoBase: {
    width: 75,
    height: 75,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  botaoMais: {
    backgroundColor: '#10b981',
  },
  botaoReset: {
    backgroundColor: '#334155',
  },
  botaoMenos: {
    backgroundColor: '#ef4444',
  },
  textoBotao: {
    fontSize: 28,
    color: '#ffffff',
    fontWeight: '600',
  }
});