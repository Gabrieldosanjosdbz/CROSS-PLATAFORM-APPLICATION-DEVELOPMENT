import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  const image = "https://media.licdn.com/dms/image/v2/D4D03AQH2fOGt-AxRwA/profile-displayphoto-scale_200_200/B4DZjJSyIVGQAY-/0/1755723802283?e=1775088000&v=beta&t=XfaNVEHul2WGIGOh0_E9rmnOnQ7sxdMfj2G0p3w4I6Q";
  
  return (
    <View style={styles.container}>
      
      <Text style={styles.nome}>Gabriel dos Anjos</Text>

      <View style={styles.foto}>
        <Image
          source={{ uri: image }}
          style={styles.imagem}
        />
      </View>

      <Link href="/perfil" asChild>
        <Pressable style={styles.botao}>
          <Text style={styles.textoBotao}>Ver meu perfil</Text>
        </Pressable>
      </Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  nome: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  imagem: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  inicial: {
    fontSize: 40,
    color: "white",
    fontWeight: "bold",
  },

  botao: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 10,
  },

  textoBotao: {
    color: "white",
    fontSize: 16,
  },
});