
import React from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';

export default function Jogo(props) {

  const { jogo, navigation } = props;

  return (
    <View style={styles.card}>
      <View style={styles.imageBackground}>
        <Image source={{ uri: jogo.imagem }} style={styles.imagem} />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{jogo.nome}</Text>
        <Text style={styles.detalhes}>🏷️ Categoria: {jogo.categoria}</Text>
        <Text style={styles.detalhes}>🎮 Plataforma: {jogo.plataforma}</Text>
        
       
        <View style={styles.botaoNavegar}>
          <Button 
            title="Ver Detalhes" 
            onPress={() => navigation.navigate('Detalhes', { jogo: jogo })}
            color="#17a2b8"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 12, backgroundColor: '#fff', marginVertical: 10, marginHorizontal: 'auto', maxWidth: 450, width: '92%', overflow: 'hidden', elevation: 3 },
  imageBackground: { width: '100%', height: 180, backgroundColor: '#1a1a1a', justifyContent: 'center', alignItems: 'center' },
  imagem: { width: '100%', height: '100%', resizeMode: 'contain' },
  infoContainer: { padding: 15 },
  titulo: { fontSize: 20, fontWeight: 'bold', color: '#212529', marginBottom: 5 },
  detalhes: { fontSize: 13, color: '#495057', marginBottom: 2 },
  botaoNavegar: { marginTop: 10 }
});