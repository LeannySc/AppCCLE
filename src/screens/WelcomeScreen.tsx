import React from "react";
// Importa Alert para mostrar un mensaje
import { View, Text, StyleSheet, Alert } from "react-native";
// Importa tu nuevo componente
import { BotonPrimario } from "../components/BotonPrimario";

export const WelcomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Bienvenido a AppCCLE!</Text>
      <Text style={styles.subtitle}>Comenzando nuestro proyecto móvil.</Text>

      {/* Añade un espacio y luego tu nuevo botón */}
      <View style={{ marginTop: 40 }}>
        <BotonPrimario
          label="Presióname"
          onPress={() => Alert.alert("¡Hola!", "El botón funciona.")}
        />
      </View>
    </View>
  );
};

// ... (los estilos se quedan igual)npx expo start --tunnel

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "gray",
  },
});
