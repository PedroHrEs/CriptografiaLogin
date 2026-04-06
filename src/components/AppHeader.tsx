import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type AppHeaderProps = {
  title: string;
};

export default function AppHeader({ title }: AppHeaderProps) {
  const router = useRouter();

  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text style={styles.homeButtonText}>APP</Text>
      </TouchableOpacity>

      <Text style={styles.headerTitle}>{title}</Text>

      <View style={styles.placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: "#0b1c26",
    borderBottomWidth: 1,
    borderBottomColor: "#16313f",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  homeButton: {
    minWidth: 64,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  homeButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  placeholder: {
    minWidth: 64,
  },
});
