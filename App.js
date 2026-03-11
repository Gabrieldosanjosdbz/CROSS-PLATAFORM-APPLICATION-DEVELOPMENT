import { useState,useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
export default function HidratacaoApp() {
  const [copos, setCopos] = useState(0);
  const [meta, setMeta] = useState(false);
  const[msg, setMgs] = useState("Clique para adicionar um copo")
  useEffect(() => {
    if(copos === 8 ) setMeta(true),setMgs("🏆 Meta do dia atingida!")
  }, [copos]);
  return (
    <View style={styles.container}>
      <Text style={styles.txtBebidas}>{copos}</Text>
      <Text style={styles.txtMeta}>{msg}</Text>
      <TouchableOpacity style={styles.btnZerar} onPress={() => {setCopos(copos == 0); setMgs("Clique para adicionar um copo")}}>
        <Text style={styles.txtButton}>Zerar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btnAumentar} onPress={() => setCopos(copos + 1)}>
        <Text style={styles.txtButton}>+</Text>
      </TouchableOpacity>
      <Text>{}</Text>
    </View>
   
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a1b' },
  btnZerar:       { marginTop: 24, backgroundColor: '#008080', paddingHorizontal: 100, paddingVertical: 16, borderRadius: 50 },
  btnAumentar:       { marginTop: 20, backgroundColor: '#f57a3d', paddingHorizontal: 120, paddingVertical: 16, borderRadius: 50 },
  txtButton: {color: "#FFFFFF", fontSize: 25, fontWeight: "bold"},
  txtMeta: {color: "#fbd026", fontSize: 25, fontWeight: "bold"},
  txtBebidas: {color: "#ff5356", fontSize: 35, fontWeight: "bold"},


});