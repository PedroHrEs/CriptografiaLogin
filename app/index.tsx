import { Redirect } from "expo-router";
import { getCurrentUserId } from "../src/services/basicAuth";

export default function Index() {
  const currentUserId = getCurrentUserId();

  if (currentUserId) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/login" />;
}
