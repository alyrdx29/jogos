import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './telas/Home.js';
import Detalhes from './telas/Detalhes.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ title: '🎮 GameStore Mobile 🕹️' }} 
        />
        <Stack.Screen 
          name="Detalhes" 
          component={Detalhes} 
          options={({ route }) => ({ title: route.params.jogo.nome })} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}