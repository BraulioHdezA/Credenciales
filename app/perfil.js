import { View, Text, StyleSheet, Image } from "react-native";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }}
          style={styles.photo}
        />

        <Text style={styles.name}>Braulio Hernández Aguilar</Text>
        <Text style={styles.info}>Matrícula: 202400123</Text>
        <Text style={styles.info}>Correo: alumno@utpuebla.edu.mx</Text>
        <Text style={styles.info}>Carrera: Desarrollo de Software Multiplataforma</Text>
        <Text style={styles.info}>Grupo: DSM-41</Text>
        <Text style={styles.info}>Tutor: Ing. Carlos Valdivia</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f6f4", justifyContent: "center", padding: 20 },
  card: { backgroundColor: "#fff", borderRadius: 22, padding: 25, alignItems: "center", elevation: 4 },
  photo: { width: 130, height: 130, borderRadius: 65, marginBottom: 20 },
  name: { fontSize: 22, fontWeight: "bold", textAlign: "center", color: "#006341" },
  info: { fontSize: 15, color: "#444", marginTop: 10, textAlign: "center" },
});