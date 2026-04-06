import { useRouter } from "expo-router";
import React from "react";
import Home from "../../src/pages/home";
import { logoutUser } from "../../src/services/basicAuth";

export default function Index() {
  const router = useRouter();

  const handleProfilePress = () => {
    router.push("/(tabs)/profile");
  };

  const handleLogoutPress = () => {
    logoutUser();
    router.replace("/login");
  };

  return (
    <Home
      onProfilePress={handleProfilePress}
      onLogoutPress={handleLogoutPress}
    />
  );
}
