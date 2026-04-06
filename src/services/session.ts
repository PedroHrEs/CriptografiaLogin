let currentUserKey = "";

export function setCurrentUserKey(userKey: string) {
  currentUserKey = userKey;
}

export function getCurrentUserKey() {
  return currentUserKey;
}

export function clearCurrentUserKey() {
  currentUserKey = "";
}
