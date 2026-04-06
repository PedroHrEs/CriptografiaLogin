import { get, ref, set } from "firebase/database";
import { database } from "./connectionFirebase";
import {
  decryptPassword,
  encryptPassword,
  normalizeEmail,
} from "../utils/passwordCrypto";
import {
  clearCurrentUserKey,
  getCurrentUserKey,
  setCurrentUserKey,
} from "./session";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  encryptedPassword: string;
  createdAt: string;
};

function createUserKey(email: string) {
  return normalizeEmail(email).replace(/[.#$\[\]]/g, "_");
}

function generateUserId() {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).slice(2, 10);

  return `uid_${timestamp}_${randomPart}`;
}

export async function registerUser(name: string, email: string, password: string) {
  const normalizedEmail = normalizeEmail(email);
  const userKey = createUserKey(normalizedEmail);
  const userRef = ref(database, `users/${userKey}`);
  const snapshot = await get(userRef);

  if (snapshot.exists()) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const userId = generateUserId();

  const userData: AppUser = {
    id: userId,
    name: name.trim(),
    email: normalizedEmail,
    encryptedPassword: encryptPassword(password, userId),
    createdAt: new Date().toISOString(),
  };

  await set(userRef, userData);
  setCurrentUserKey(userKey);

  return userData;
}

export async function loginUser(email: string, password: string) {
  const normalizedEmail = normalizeEmail(email);
  const userKey = createUserKey(normalizedEmail);
  const snapshot = await get(ref(database, `users/${userKey}`));

  if (!snapshot.exists()) {
    throw new Error("USER_NOT_FOUND");
  }

  const userData = snapshot.val() as AppUser;
  const decryptedPassword = decryptPassword(userData.encryptedPassword, userData.id);

  if (decryptedPassword !== password) {
    throw new Error("INVALID_PASSWORD");
  }

  setCurrentUserKey(userKey);
  return userData;
}

export async function getCurrentUserProfile() {
  const currentUserKey = getCurrentUserKey();

  if (!currentUserKey) {
    return null;
  }

  const snapshot = await get(ref(database, `users/${currentUserKey}`));

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.val() as AppUser;
}

export function getCurrentUserId() {
  return getCurrentUserKey();
}

export function logoutUser() {
  clearCurrentUserKey();
}
