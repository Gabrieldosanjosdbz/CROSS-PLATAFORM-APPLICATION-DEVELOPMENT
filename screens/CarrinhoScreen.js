import { View, Text, FlatList } from 'react-native';
import { useCarrinho } from '../context/CarrinhoContext';

export default function CarrinhoScreen() {
  const { carrinho } = useCarrinho();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
        Carrinho
      </Text>

      {carrinho.length === 0 ? (
        <Text>Seu carrinho está vazio</Text>
      ) : (
        <FlatList
          data={carrinho}
          keyExtractor={(item, index) => item.id + '-' + index}
          renderItem={({ item }) => (
            <Text style={{ fontSize: 18, marginVertical: 5 }}>
              {item.nome} - R$ {item.preco}
            </Text>
          )}
        />
      )}
    </View>
  );
}