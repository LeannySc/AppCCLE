import React from "react";
import { StatusBar } from "expo-status-bar";
import { WelcomeScreen } from "./src/screens/WelcomeScreen"; // 1. Importa tu nueva pantalla

export default function App() {
  return (
    <>
      {/* 2. Muestra tu pantalla aquí */}
      <WelcomeScreen />
      <StatusBar style="auto" />
    </>
  );
}
