import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Jogo from './componentes/Jogo.js';

export default function App() {
  
  const listaJogos = [
    { 
      id: '1', 
      nome: 'Minecraft', 
      categoria: 'Sandbox', 
      plataforma: 'PC', 
      descricao: 'Jogo de construção e sobrevivência em mundo aberto feito de blocks.', 
      imagem: 'https://xboxwire.thesourcemediaassets.com/sites/8/2024/05/Hero-bdef2532984d6fcafc40.jpg', 
      data: '01/06/2011' 
    },
    { 
      id: '2', 
      nome: 'GTA V', 
      categoria: 'Ação/Aventura', 
      plataforma: 'PS5', 
      descricao: 'Viva as histórias cruzadas de três criminosos na cidade de Los Santos.', 
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh-lWGPUxwRb0vPt2yMYNFFL5TJsWIRqZ_hQ&s', 
      data: '17/09/2013' 
    },
    { 
      id: '3', 
      nome: 'The Witcher 3', 
      categoria: 'RPG', 
      plataforma: 'PC/Consoles', 
      descricao: 'Cace monstros e procure a criança da profecia como Geralt de Rívia.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/0/06/TW3_Wild_Hunt.png', 
      data: '19/05/2015' 
    },
    { 
      id: '4', 
      nome: 'Elden Ring', 
      categoria: 'Soulslike', 
      plataforma: 'Xbox Series X', 
      descricao: 'Explore as Terras Intermédias e reivindique o poder do Anel Prístino.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/thumb/0/0d/Elden_Ring_capa.jpg/330px-Elden_Ring_capa.jpg', 
      data: '25/02/2022' 
    },
    { 
      id: '5', 
      nome: 'EA Sports FC 26', 
      categoria: 'Esporte', 
      plataforma: 'PS5/PC', 
      descricao: 'O simulador de futebol mais famoso do mundo com elencos atualizados.', 
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFQpaJGkdcfsCx-ja_YNgBveOR2tK7goLCfw&s', 
      data: '28/09/2025' 
    },
    { 
      id: '6', 
      nome: 'Valorant', 
      categoria: 'FPS', 
      plataforma: 'PC', 
      descricao: 'Confronte tático em equipes de 5 contra 5 combinando tiro e habilidades.', 
      imagem: 'https://www.riotgames.com/darkroom/1440/8d5c497da1c2eeec8cffa99b01abc64b:5329ca773963a5b739e98e715957ab39/ps-f2p-val-console-launch-16x9.jpg', 
      data: '02/06/2020' 
    },
    { 
      id: '7', 
      nome: 'Cyberpunk 2077', 
      categoria: 'RPG / Ação', 
      plataforma: 'PC', 
      descricao: 'Torne-se um mercenário urbano na megalópole futurista de Night City.', 
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRf_ycjSiHVDECccmUDyBU1uP9d2Kp-NqbSg&s', 
      data: '10/12/2020' 
    },
    { 
      id: '8', 
      nome: 'Stardew Valley', 
      categoria: 'Simulação', 
      plataforma: 'Nintendo Switch', 
      descricao: 'Herde o antigo lote de fazenda do seu avô e comece uma nova vida.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/en/f/fd/Logo_of_Stardew_Valley.png', 
      data: '26/02/2016' 
    },
    { 
      id: '9', 
      nome: 'God of War Ragnarok', 
      categoria: 'Ação', 
      plataforma: 'PS5', 
      descricao: 'Kratos e Atreus devem viajar pelos Nove Reinos em busca de respostas.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/a/a5/God_of_War_Ragnar%C3%B6k_capa.jpg', 
      data: '09/11/2022' 
    },
    { 
      id: '10', 
      nome: 'Red Dead Redemption 2', 
      categoria: 'Mundo Aberto', 
      plataforma: 'Xbox One', 
      descricao: 'A história épica do fora da lei Arthur Morgan no fim da era do Velho Oeste.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/e/e7/Red_Dead_Redemption_2.png', 
      data: '26/10/2018' 
    },
    { 
      id: '11', 
      nome: 'Among Us', 
      categoria: 'Casual', 
      plataforma: 'Mobile/PC', 
      descricao: 'Trabalhe em equipe para preparar a nave, mas cuidado com os impostores.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/en/9/9a/Among_Us_cover_art.jpg', 
      data: '15/06/2018' 
    },
    { 
      id: '12', 
      nome: 'League of Legends', 
      categoria: 'MOBA', 
      plataforma: 'PC', 
      descricao: 'Dispute partidas competitivas em arenas controlando campeões poderosos.', 
      imagem: 'https://blog.publicidade.uol.com.br/wp-content/uploads/2019/01/UOL-AD_LAB-League-of-Legends.jpg', 
      data: '27/10/2009' 
    },
    { 
      id: '13', 
      nome: 'Hollow Knight', 
      categoria: 'Metroidvania', 
      plataforma: 'PC/Switch', 
      descricao: 'Forje seu próprio caminho em um reino em ruínas de insetos e heróis.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/a/a1/Hollow_Knight_Cover.jpg', 
      data: '24/02/2017' 
    },
    { 
      id: '14', 
      nome: 'Counter-Strike 2', 
      categoria: 'FPS', 
      plataforma: 'PC', 
      descricao: 'A evolução do jogo de tiro tático definitivo focado em objetivos de equipes.', 
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDcXT8ddSbjjLw9IakVCfgNy5T1TuMKTizZw&s', 
      data: '27/09/2023' 
    },
    { 
      id: '15', 
      nome: 'Zelda: Tears of the Kingdom', 
      categoria: 'Aventura', 
      plataforma: 'Nintendo Switch', 
      descricao: 'Explore as vastas terras e os céus flutuantes do reino de Hyrule.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fb/The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg/250px-The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg', 
      data: '12/05/2023' 
    },
    { 
      id: '16', 
      nome: 'Rocket League', 
      categoria: 'Esporte/Carros', 
      plataforma: 'PC/Consoles', 
      descricao: 'Um híbrido de alta potência de futebol no estilo arcade e caos automotivo.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/e/e8/Rocket_League.jpg', 
      data: '07/07/2015' 
    },
    { 
      id: '17', 
      nome: 'Fall Guys', 
      categoria: 'Party Game', 
      plataforma: 'PC/Consoles', 
      descricao: 'Corra, tropece e caia contra hordas de competidores em arenas malucas.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/9/96/Fall_Guys_capa.jpeg', 
      data: '04/08/2020' 
    },
    { 
      id: '18', 
      nome: 'Terraria', 
      categoria: 'Sandbox', 
      plataforma: 'PC/Mobile', 
      descricao: 'O mundo está ao seu alcance enquanto você luta pela sobrevivência, fortuna e glória.', 
      imagem: 'https://upload.wikimedia.org/wikipedia/pt/e/ee/Terraria_capa.png', 
      data: '16/05/2011' 
    },
    { 
      id: '19', 
      nome: 'Resident Evil 4 Remake', 
      categoria: 'Terror/Ação', 
      plataforma: 'PS5/Xbox', 
      descricao: 'Sobrevivência extrema e ação reimaginadas na missão de resgate de Leon S. Kennedy.', 
      imagem: 'https://static.wixstatic.com/media/0baeeb_4562944dd8394f42bfd3159673b26e1a~mv2.webp/v1/fill/w_568,h_368,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/0baeeb_4562944dd8394f42bfd3159673b26e1a~mv2.webp', 
      data: '24/03/2023' 
    },
    { 
      id: '20', 
      nome: 'Forza Horizon 5', 
      categoria: 'Corrida', 
      plataforma: 'PC/Xbox', 
      descricao: 'Lidere expedições impressionantes pelas paisagens vibrantes e em evolução do México.', 
      imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnwsa0CZgM6cGiSCGfKOX4qH2-RGyov6EcqQ&s', 
      data: '09/11/2021' 
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>🎮 GameStore Mobile 🕹️</Text>
        <Text style={styles.subtitulo}>Catálogo Completo: {listaJogos.length} Games</Text>
      </View>

      <FlatList
        data={listaJogos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Jogo
            nome={item.nome}
            categoria={item.categoria}
            plataforma={item.plataforma}
            descricao={item.descricao}
            imagem={item.imagem}
            data={item.data}
          />
        )}
        contentContainerStyle={styles.listaContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e9ecef' },
  header: { backgroundColor: '#343a40', paddingVertical: 20, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 3, borderBottomColor: '#17a2b8' },
  headerTitulo: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  subtitulo: { color: '#a0aec0', fontSize: 13, marginTop: 4 },
  listaContent: { paddingBottom: 20 }
});