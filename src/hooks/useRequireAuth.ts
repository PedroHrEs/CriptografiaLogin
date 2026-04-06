import { useRouter } from "expo-router";
import { useEffect } from "react";
import { getCurrentUserId } from "../services/basicAuth";

export function useRequireAuth() {
  const router = useRouter();
  const currentUserId = getCurrentUserId();

  useEffect(() => {
    if (!currentUserId) {
      router.replace("/login");
    }
  }, [currentUserId, router]);

  return !!currentUserId;
}
