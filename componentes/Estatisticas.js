import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Button, FlatList } from 'react-native';

export default function Estatisticas(props) {
  // 1. Estados pedidos na Atividade usando useState
  const [likes, setLikes] = useState(0);
  const [favorito, setFavorito] = useState(false);
  const [comentarios, setComentarios] = useState([]);
  const [novoComentario, setNovoComentario] = useState('');

  // 2. Funções de ação
  const tratarCurtir = () => {
    setLikes(likes + 1);
  };

  const tratarDescurtir = () => {
    // Validação obrigatória: impede que os likes fiquem menores do que zero
    if (likes > 0) {
      setLikes(likes - 1);
    }
  };

  const alternarFavorito = () => {
    setFavorito(!favorito);
  };

  const adicionarComentario = () => {
    if (novoComentario.trim() !== '') {
      // Adiciona o comentário na lista do estado
      setComentarios([...comentarios, novoComentario]);
      setNovoComentario(''); // Limpa o campo de entrada
    }
  };

  return (
    <View style={styles.container}>
      {/* Seção de Likes e Favoritos */}
      <View style={styles.interacoesRow}>
        <View style={styles.likesContainer}>
          <TouchableOpacity style={styles.btnCurtir} onPress={tratarCurtir}>
            <Text style={styles.btnTexto}>👍 Curtir</Text>
          </TouchableOpacity>
          
          <Text style={styles.contadorLikes}>{likes} Likes</Text>

          <TouchableOpacity style={styles.btnDescurtir} onPress={tratarDescurtir}>
            <Text style={styles.btnTexto}>👎 Descurtir</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={[styles.btnFavorito, favorito && styles.btnFavoritoAtivo]} onPress={alternarFavorito}>
          <Text style={styles.btnTexto}>{favorito ? '⭐ Favoritado' : '✩ Favoritar'}</Text>
        </TouchableOpacity>
      </View>

      {/* Seção de Comentários */}
      <View style={styles.comentariosSection}>
        <Text style={styles.comentariosTitulo}>Comentários ({comentarios.length}):</Text>
        
        {comentarios.map((item, index) => (
          <Text key={index} style={styles.comentarioTexto}>💬 {item}</Text>
        ))}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Escreva um comentário..."
            value={novoComentario}
            onChangeText={setNovoComentario}
          />
          <Button title="Enviar" color="#28a745" onPress={adicionarComentario} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: '#f8f9fa', borderTopWidth: 1, borderTopColor: '#e0e0e0' },
  interacoesRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  likesContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btnCurtir: { backgroundColor: '#28a745', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6 },
  btnDescurtir: { backgroundColor: '#dc3545', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6 },
  btnFavorito: { backgroundColor: '#6c757d', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  btnFavoritoAtivo: { backgroundColor: '#ffc107' },
  btnTexto: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  contadorLikes: { fontSize: 14, fontWeight: 'bold', color: '#333', minWidth: 50, textAlign: 'center' },
  comentariosSection: { borderTopWidth: 1, borderTopColor: '#e9ecef', paddingTop: 10 },
  comentariosTitulo: { fontSize: 14, fontWeight: 'bold', color: '#495057', marginBottom: 6 },
  comentarioTexto: { fontSize: 13, color: '#495057', backgroundColor: '#fff', padding: 6, borderRadius: 4, marginVertical: 3, borderWidth: 1, borderColor: '#ebdfee' },
  inputContainer: { flexDirection: 'row', marginTop: 10, gap: 5 },
  input: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ced4da', borderRadius: 6, paddingHorizontal: 10, fontSize: 13, height: 35 }
});