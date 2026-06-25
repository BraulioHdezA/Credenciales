import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Accesos() {
  const accesos = [
    { fecha: "25/06/2026", hora: "07:15 AM", tipo: "Entrada" },
    { fecha: "25/06/2026", hora: "02:10 PM", tipo: "Salida" },
    { fecha: "24/06/2026", hora: "07:20 AM", tipo: "Entrada" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Historial de Accesos</Text>

      {accesos.map((item, index) => (
        <View key={index} style={styles.card}>
          <Ionicons name="log-in-outline" size={32} color="#006341" />
          <View>
            <Text style={styles.type}>{item.tipo}</Text>
            <Text style={styles.text}>Fecha: {item.fecha}</Text>
            <Text style={styles.text}>Hora: {item.hora}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f6f4", padding: 18 },
  title: { fontSize: 25, fontWeight: "bold", color: "#006341", marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    flexDirection: "row",
    gap: 15,
    elevation: 3,
  },
  type: { fontSize: 18, fontWeight: "bold" },
  text: { color: "#555", marginTop: 4 },
});