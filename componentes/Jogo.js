import React, { useState } from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import Estatisticas from './Estatisticas.js';

export default function Jogo(props) {
  const [mostrarDescricao, setMostrarDescricao] = useState(false);

  return (
    <View style={styles.card}>
      
      <View style={styles.imageBackground}>
        <Image source={{ uri: props.imagem }} style={styles.imagem} />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{props.nome}</Text>
        <Text style={styles.detalhes}>🏷️ Categoria: {props.categoria}</Text>
        <Text style={styles.detalhes}>🎮 Plataforma: {props.plataforma}</Text>
        <Text style={styles.detalhes}>📅 Lançamento: {props.data}</Text>

        <View style={styles.botaoDescricao}>
          <Button 
            title={mostrarDescricao ? "Ocultar Descrição" : "Mostrar Descrição"} 
            onPress={() => setMostrarDescricao(!mostrarDescricao)}
            color="#17a2b8"
          />
        </View>

        {mostrarDescricao && <Text style={styles.descricao}>{props.descricao}</Text>}
      </View>

      <Estatisticas nomeJogo={props.nome} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    borderWidth: 1, 
    borderColor: '#e0e0e0', 
    borderRadius: 12, 
    backgroundColor: '#fff', 
    marginVertical: 10, 
    marginHorizontal: 'auto', 
    maxWidth: 450, 
    width: '92%', 
    overflow: 'hidden', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 6, 
    elevation: 3 
  },
  
  imageBackground: {
    width: '100%',
    height: 220,
    backgroundColor: '#1a1a1a', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  imagem: { 
    width: '100%', 
    height: '100%', 
    resizeMode: 'contain' 
  },
  infoContainer: { padding: 15 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#212529', marginBottom: 8 },
  detalhes: { fontSize: 14, color: '#495057', marginBottom: 4 },
  botaoDescricao: { marginVertical: 10 },
  descricao: { fontSize: 14, color: '#6c757d', fontStyle: 'italic', backgroundColor: '#f1f3f5', padding: 10, borderRadius: 6, marginTop: 5 },
});