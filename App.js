import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  const usuario = {
    nome: "Lingard Matador de Bambi",
    bio: "Parceiro do memphis",
    avatar: "https://pbs.twimg.com/media/HCSt7-KXwAA9kks.jpg",
    curso: {
      nome: "Ciencias da Computação",
      semestre: "3º semestre"
    },
    contato: {
      github: {
        foto: "....",
        link: "https://github.com/Gabrieldosanjosdbz"
      },
      linkedin: {
        foto: "....",
        link: "...."
      },
      label: "Entre em contato comigo"
    }
  };
  return (
    <View style={styles.container}>
      {/* Avatar */}
      <Image
        source={{ uri: usuario.avatar }}
        style={styles.avatar}
      />
      {/* Nome */}
      <Text style={styles.nome}>{usuario.nome}</Text>
      {/* Bio */}
      <Text style={styles.bio}>{usuario.bio}</Text>
      {/* curso */}
      <View style={styles.curso}>
        <Text style={styles.cursoInfo}>Curso:</Text>
        <Text style={styles.cursoSubInfo}>• Nome: {usuario.curso.nome}</Text>
        <Text style={styles.cursoSubInfo}>• Semestre: {usuario.curso.semestre}</Text>
      </View>

      <View style={styles.curso}>
        <Text style={styles.contato}>{usuario.contato.label}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a0a0a',
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#E1306C',
    marginBottom: 16,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 16,
  },
  stats: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  stat: {
    color: '#fff',
    fontSize: 14,
  },
  curso: {
    width: '100%'
  },
  cursoInfo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  cursoSubInfo: {
    fontSize: 15,
    color: '#fff',
    marginBottom: 8,
  },
  contato: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginTop: 30,
  }
});