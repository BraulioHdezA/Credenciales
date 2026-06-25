import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Biblioteca() {
  const libros = [
    { libro: "Programación en Java", fecha: "10/06/2026", estado: "Devuelto" },
    { libro: "Base de Datos", fecha: "15/06/2026", estado: "Prestado" },
    { libro: "Redes de Computadoras", fecha: "20/06/2026", estado: "Devuelto" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Historial de Biblioteca</Text>

      {libros.map((item, index) => (
        <View key={index} style={styles.card}>
          <Ionicons name="book-outline" size={35} color="#006341" />
          <View style={{ flex: 1 }}>
            <Text style={styles.book}>{item.libro}</Text>
            <Text style={styles.text}>Fecha: {item.fecha}</Text>
            <Text style={item.estado === "Prestado" ? styles.pending : styles.done}>
              {item.estado}
            </Text>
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
  book: { fontSize: 17, fontWeight: "bold" },
  text: { color: "#555", marginTop: 5 },
  done: { color: "#006341", fontWeight: "bold", marginTop: 5 },
  pending: { color: "#d48b00", fontWeight: "bold", marginTop: 5 },
});