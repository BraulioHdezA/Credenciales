import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Servicios() {
  const servicios = [
    "Constancia de estudios",
    "Consulta de horarios",
    "Reinscripción",
    "Adeudos escolares",
    "Calendario académico",
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Servicios Escolares</Text>

      {servicios.map((item, index) => (
        <View key={index} style={styles.card}>
          <Ionicons name="document-text-outline" size={30} color="#006341" />
          <Text style={styles.text}>{item}</Text>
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
    marginBottom: 14,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    elevation: 3,
  },
  text: { fontSize: 16, fontWeight: "bold", color: "#333" },
});