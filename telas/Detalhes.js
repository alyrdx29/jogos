import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

import Estatisticas from '../componentes/Estatisticas.js';

export default function Detalhes({ route }) {
  const { jogo } = route.params;

  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.imageBackground}>
        <Image source={{ uri: jogo.imagem }} style={styles.imagem} />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.nome}>{jogo.nome}</Text>
        
        <View style={styles.fitaTags}>
          <Text style={styles.tag}>🏷️ {jogo.categoria}</Text>
          <Text style={styles.tag}>🎮 {jogo.plataforma}</Text>
          <Text style={styles.tag}>📅 {jogo.data}</Text>
        </View>

        <Text style={styles.subtitulo}>Sinopse do Jogo:</Text>
        <Text style={styles.descricao}>{jogo.descricao}</Text>
      </View>

      
      <Estatisticas nomeJogo={jogo.nome} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imageBackground: { width: '100%', height: 260, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center' },
  imagem: { width: '100%', height: '100%', resizeMode: 'contain' },
  infoContainer: { padding: 20 },
  nome: { fontSize: 26, fontWeight: 'bold', color: '#212529', marginBottom: 10 },
  fitaTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 15 },
  tag: { backgroundColor: '#f1f3f5', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, fontSize: 12, color: '#495057', fontWeight: '500' },
  subtitulo: { fontSize: 16, fontWeight: 'bold', color: '#343a40', marginTop: 10, marginBottom: 5 },
  descricao: { fontSize: 15, color: '#6c757d', lineHeight: 22, fontStyle: 'italic' }
});