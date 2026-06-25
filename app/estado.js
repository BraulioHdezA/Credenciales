import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Estado() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="school-outline" size={70} color="#006341" />
        <Text style={styles.title}>Estado Escolar</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Estado:</Text>
          <Text style={styles.active}>Activo</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Cuatrimestre:</Text>
          <Text style={styles.value}>4°</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Grupo:</Text>
          <Text style={styles.value}>DSM-41</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Última reinscripción:</Text>
          <Text style={styles.value}>Enero 2026</Text>
        </View>

        <View style={styles.message}>
          <Text style={styles.messageText}>Tu credencial se encuentra vigente.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f2f6f4" },
  card: { backgroundColor: "#fff", padding: 25, borderRadius: 22, alignItems: "center", elevation: 4 },
  title: { fontSize: 25, fontWeight: "bold", color: "#006341", marginVertical: 20 },
  row: { width: "100%", flexDirection: "row", justifyContent: "space-between", marginVertical: 10 },
  label: { fontWeight: "bold", color: "#333" },
  value: { color: "#555" },
  active: { color: "#006341", fontWeight: "bold" },
  message: { marginTop: 25, backgroundColor: "#e8f5e9", padding: 15, borderRadius: 15 },
  messageText: { color: "#006341", fontWeight: "bold" },
});