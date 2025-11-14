import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const WelcomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Bienvenido a AppCCLE!</Text>
      <Text style={styles.subtitle}>Comenzando nuestro proyecto móvil.</Text>
    </View>
  );
};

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
