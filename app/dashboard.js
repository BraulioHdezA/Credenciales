import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Dashboard() {
  const opciones = [
    ["credencial", "Mi Credencial", "card-outline"],
    ["qr", "QR Acceso", "qr-code-outline"],
    ["estado", "Estado Escolar", "school-outline"],
    ["biblioteca", "Biblioteca", "book-outline"],
    ["accesos", "Historial Accesos", "time-outline"],
    ["perfil", "Perfil", "person-outline"],
    ["notificaciones", "Notificaciones", "notifications-outline"],
    ["servicios", "Servicios", "business-outline"],
    ["configuracion", "Configuración", "settings-outline"],
    ["ayuda", "Ayuda", "help-circle-outline"],
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Credencial Digital UTP</Text>
        <Text style={styles.subtitle}>Bienvenido, Braulio Hernández</Text>
      </View>

      <View style={styles.statusCard}>
        <Ionicons name="checkmark-circle" size={45} color="#006341" />
        <View>
          <Text style={styles.statusTitle}>Estudiante Activo</Text>
          <Text style={styles.statusText}>Acceso permitido al campus</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {opciones.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() => router.push(`/${item[0]}`)}
          >
            <Ionicons name={item[2]} size={34} color="#006341" />
            <Text style={styles.cardText}>{item[1]}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f6f4" },
  header: {
    backgroundColor: "#006341",
    padding: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: { color: "#fff", fontSize: 26, fontWeight: "bold" },
  subtitle: { color: "#e8f5e9", marginTop: 5 },
  statusCard: {
    backgroundColor: "#fff",
    margin: 18,
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    elevation: 4,
  },
  statusTitle: { fontSize: 18, fontWeight: "bold", color: "#006341" },
  statusText: { color: "#555" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingBottom: 20,
  },
  card: {
    width: "42%",
    backgroundColor: "#fff",
    margin: 10,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    elevation: 3,
  },
  cardText: {
    marginTop: 10,
    textAlign: "center",
    fontWeight: "bold",
    color: "#333",
  },
});