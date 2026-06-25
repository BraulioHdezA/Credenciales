import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#006341" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
        contentStyle: { backgroundColor: "#f2f6f4" },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="dashboard" options={{ title: "Inicio UTP" }} />
      <Stack.Screen name="credencial" options={{ title: "Mi Credencial" }} />
      <Stack.Screen name="qr" options={{ title: "QR de Acceso" }} />
      <Stack.Screen name="estado" options={{ title: "Estado Escolar" }} />
      <Stack.Screen name="biblioteca" options={{ title: "Biblioteca" }} />
      <Stack.Screen name="accesos" options={{ title: "Historial de Accesos" }} />
      <Stack.Screen name="perfil" options={{ title: "Perfil" }} />
      <Stack.Screen name="notificaciones" options={{ title: "Notificaciones" }} />
      <Stack.Screen name="servicios" options={{ title: "Servicios Escolares" }} />
      <Stack.Screen name="configuracion" options={{ title: "Configuración" }} />
      <Stack.Screen name="ayuda" options={{ title: "Ayuda" }} />
    </Stack>
  );
}