import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Credencial() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.uni}>Universidad Tecnológica de Puebla</Text>

        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }}
          style={styles.photo}
        />

        <Text style={styles.name}>Braulio Hernández Aguilar</Text>
        <Text style={styles.text}>Matrícula: 202400123</Text>
        <Text style={styles.text}>Área: Desarrollo de Software</Text>
        <Text style={styles.text}>Carrera: DSM</Text>
        <Text style={styles.text}>Vigencia: Agosto 2027</Text>

        <View style={styles.activeBox}>
          <Ionicons name="checkmark-circle" size={22} color="#fff" />
          <Text style={styles.activeText}>ACTIVO</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => router.push("/qr")}>
          <Text style={styles.buttonText}>Ver QR de Acceso</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#f2f6f4" },
  card: {
    width: "88%",
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    elevation: 5,
    borderTopWidth: 10,
    borderTopColor: "#006341",
  },
  uni: { fontSize: 18, fontWeight: "bold", color: "#006341", textAlign: "center" },
  photo: { width: 120, height: 120, borderRadius: 60, marginVertical: 20 },
  name: { fontSize: 22, fontWeight: "bold", textAlign: "center" },
  text: { fontSize: 15, color: "#444", marginTop: 8 },
  activeBox: {
    marginTop: 20,
    backgroundColor: "#006341",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  activeText: { color: "#fff", fontWeight: "bold" },
  button: {
    backgroundColor: "#f2b705",
    width: "100%",
    padding: 14,
    borderRadius: 25,
    marginTop: 25,
    alignItems: "center",
  },
  buttonText: { fontWeight: "bold", color: "#003b2a" },
});