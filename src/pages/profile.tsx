import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import AppHeader from "../components/AppHeader";
import { useRequireAuth } from "../hooks/useRequireAuth";
import { getCurrentUserProfile, type AppUser } from "../services/basicAuth";

export default function ProfilePage() {
  const isAuthenticated = useRequireAuth();
  const [user, setUser] = useState<AppUser | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const profile = await getCurrentUserProfile();
      setUser(profile);
    };

    loadUser();
  }, []);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <View style={styles.screen}>
      <AppHeader title="Perfil" />

      <View style={styles.card}>
        <Text style={styles.label}>Nome</Text>
        <Text style={styles.value}>{user?.name ?? "Usuario nao encontrado"}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email ?? "-"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#030d13",
  },
  card: {
    margin: 24,
    backgroundColor: "#0b1c26",
    borderRadius: 18,
    padding: 24,
    borderWidth: 1,
    borderColor: "#16313f",
  },
  label: {
    color: "#7f97a3",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 6,
  },
  value: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
});
