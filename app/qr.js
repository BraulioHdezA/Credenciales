import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function QR() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>QR de Acceso</Text>

      <View style={styles.qrBox}>
        <Ionicons name="qr-code-outline" size={190} color="#006341" />
      </View>

      <Text style={styles.name}>Braulio Hernández Aguilar</Text>
      <Text style={styles.text}>Matrícula: 202400123</Text>

      <View style={styles.access}>
        <Ionicons name="checkmark-circle" size={24} color="#fff" />
        <Text style={styles.accessText}>Acceso permitido</Text>
      </View>

      <Text style={styles.footer}>Credencial válida hasta Agosto 2027</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#f2f6f4", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", color: "#006341", marginBottom: 25 },
  qrBox: { backgroundColor: "#fff", padding: 25, borderRadius: 25, elevation: 5 },
  name: { fontSize: 20, fontWeight: "bold", marginTop: 25, textAlign: "center" },
  text: { color: "#555", marginTop: 6 },
  access: {
    backgroundColor: "#006341",
    padding: 13,
    paddingHorizontal: 25,
    borderRadius: 25,
    flexDirection: "row",
    gap: 8,
    marginTop: 25,
  },
  accessText: { color: "#fff", fontWeight: "bold" },
  footer: { marginTop: 20, color: "#555" },
});