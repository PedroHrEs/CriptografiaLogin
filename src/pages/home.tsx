import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AppHeader from "../components/AppHeader";

type HomeProps = {
  onProfilePress?: () => void;
  onLogoutPress?: () => void;
};

export default function Home({ onProfilePress, onLogoutPress }: HomeProps) {
  return (
    <View style={styles.screen}>
      <AppHeader title="Tela Inicial" />

      <View style={styles.container}>
        <Text style={styles.welcomeText}>Bem vindo</Text>

        <TouchableOpacity style={styles.profileButton} onPress={onProfilePress}>
          <Text style={styles.profileButtonText}>Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={onLogoutPress}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#030d13",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  welcomeText: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 28,
    textAlign: "center",
  },
  profileButton: {
    width: "100%",
    maxWidth: 240,
    backgroundColor: "#ffffff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 14,
  },
  profileButtonText: {
    color: "#121212",
    fontSize: 18,
    fontWeight: "600",
  },
  logoutButton: {
    width: "100%",
    maxWidth: 240,
    backgroundColor: "#ff6b6b",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  logoutButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
});
