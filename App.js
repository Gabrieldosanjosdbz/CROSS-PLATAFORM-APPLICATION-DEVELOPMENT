import React, { useState } from 'react';
import { View, Button } from 'react-native';

import { CarrinhoProvider } from './context/CarrinhoContext';
import ProdutosScreen from './screens/ProdutosScreen';
import CarrinhoScreen from './screens/CarrinhoScreen';

export default function App() {
  const [tela, setTela] = useState('produtos');

  return (
    <CarrinhoProvider>
      <View style={{ flex: 1 }}>
        
        {tela === 'produtos' ? <ProdutosScreen /> : <CarrinhoScreen />}

        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          <Button title="Produtos" onPress={() => setTela('produtos')} />
          <Button title="Carrinho" onPress={() => setTela('carrinho')} />
        </View>

      </View>
    </CarrinhoProvider>
  );
}