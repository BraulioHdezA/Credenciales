import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function LoginUTP() {
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const [recordar, setRecordar] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const iniciarSesion = () => {
    if (matricula === "" || password === "") {
      Alert.alert("Error", "Ingresa tu matrícula y contraseña");
      return;
    }

    router.replace("/dashboard");
  };

  return (
    <LinearGradient colors={["#003B73", "#005FA3"]} style={styles.container}>
      <View style={styles.backgroundPattern}>
        <Text style={styles.patternText}>UTP  UTP  UTP  UTP  UTP</Text>
        <Text style={styles.patternText}>Universidad Tecnológica de Puebla</Text>
        <Text style={styles.patternText}>Credencial Digital  QR  Acceso</Text>
        <Text style={styles.patternText}>UTP  UTP  UTP  UTP  UTP</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>UTP</Text>
          </View>

          <Text style={styles.title}>Credencial UTP</Text>
          <Text style={styles.subtitle}>Acceso rápido estudiantil</Text>
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color="#777" />
          <TextInput
            placeholder="Matrícula"
            value={matricula}
            onChangeText={setMatricula}
            style={styles.input}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color="#777" />
          <TextInput
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!mostrarPassword}
            style={styles.input}
            placeholderTextColor="#999"
          />

          <TouchableOpacity onPress={() => setMostrarPassword(!mostrarPassword)}>
            <Ionicons
              name={mostrarPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color="#777"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.rememberContainer}
          onPress={() => setRecordar(!recordar)}
        >
          <View style={[styles.checkbox, recordar && styles.checkboxActive]}>
            {recordar && <Ionicons name="checkmark" size={13} color="#fff" />}
          </View>
          <Text style={styles.rememberText}>Recordarme</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={iniciarSesion}>
          <Text style={styles.loginText}>INICIAR SESIÓN</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
        </TouchableOpacity>

        <View style={styles.waveOne} />
        <View style={styles.waveTwo} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Universidad Tecnológica de Puebla</Text>
          <Text style={styles.footerTextSmall}>Credencial Digital UTP</Text>
        </View>
      </View>

      <Text style={styles.webText}>www.utpuebla.edu.mx</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  backgroundPattern: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "space-evenly",
    alignItems: "center",
    opacity: 0.12,
  },

  patternText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  card: {
    width: "78%",
    height: 560,
    backgroundColor: "#fff",
    borderRadius: 22,
    paddingHorizontal: 28,
    paddingTop: 45,
    overflow: "hidden",
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 35,
  },

  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#007A3D",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  logoText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#003B73",
  },

  subtitle: {
    fontSize: 13,
    color: "#666",
    marginTop: 3,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 25,
    paddingHorizontal: 12,
    height: 45,
    marginBottom: 14,
    backgroundColor: "#fafafa",
  },

  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
  },

  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    marginLeft: 5,
  },

  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#999",
    marginRight: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxActive: {
    backgroundColor: "#007A3D",
    borderColor: "#007A3D",
  },

  rememberText: {
    color: "#555",
    fontSize: 12,
  },

  loginButton: {
    backgroundColor: "#003B73",
    height: 45,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },

  forgotText: {
    textAlign: "center",
    color: "#007A3D",
    marginTop: 14,
    fontSize: 12,
    fontWeight: "600",
  },

  waveOne: {
    position: "absolute",
    width: 360,
    height: 160,
    backgroundColor: "#009FE3",
    borderRadius: 120,
    bottom: -60,
    right: -120,
    transform: [{ rotate: "-15deg" }],
  },

  waveTwo: {
    position: "absolute",
    width: 360,
    height: 150,
    backgroundColor: "#003B73",
    borderRadius: 120,
    bottom: -90,
    left: -90,
    transform: [{ rotate: "12deg" }],
  },

  footer: {
    position: "absolute",
    bottom: 25,
    right: 22,
    alignItems: "flex-end",
  },

  footerText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },

  footerTextSmall: {
    color: "#fff",
    fontSize: 9,
  },

  webText: {
    color: "#fff",
    marginTop: 18,
    fontSize: 12,
    fontWeight: "600",
  },
});