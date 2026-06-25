import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Ayuda() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="help-circle-outline" size={80} color="#006341" />

        <Text style={styles.title}>Centro de Ayuda</Text>
        <Text style={styles.text}>Correo: soporte@utpuebla.edu.mx</Text>
        <Text style={styles.text}>Teléfono: 222 000 0000</Text>
        <Text style={styles.text}>Horario: Lunes a Viernes</Text>
        <Text style={styles.text}>Área: Servicios Escolares UTP</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f6f4", justifyContent: "center", padding: 20 },
  card: { backgroundColor: "#fff", borderRadius: 22, padding: 25, alignItems: "center", elevation: 4 },
  title: { fontSize: 25, fontWeight: "bold", color: "#006341", marginVertical: 20 },
  text: { fontSize: 16, color: "#444", marginTop: 10, textAlign: "center" },
});