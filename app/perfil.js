import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Perfil() {

  const router = useRouter();

  return (
    <View style={styles.container}>

      <Text style={styles.curso}>CCPQ · 2026</Text>

      <View style={styles.cards}>

        <View style={styles.card}>
          <Text>React</Text>
        </View>

        <View style={styles.card}>
          <Text>Node.js</Text>
        </View>

        <View style={styles.card}>
          <Text>Python</Text>
        </View>

      </View>

      <Pressable style={styles.botao} onPress={() => router.back()}>
        <Text style={styles.textoBotao}>Voltar</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  curso: {
    fontSize: 24,
    marginBottom: 30,
  },

  cards: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 30,
  },

  card: {
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
  },

  botao: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
  },

  textoBotao: {
    color: "white",
  },
});