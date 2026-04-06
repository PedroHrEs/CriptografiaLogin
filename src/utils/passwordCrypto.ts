export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function getSecretKey(userId: string) {
  return `${userId}|atividade-redes`;
}

export function encryptPassword(password: string, userId: string) {
  const key = getSecretKey(userId);
  let encrypted = "";

  for (let index = 0; index < password.length; index += 1) {
    const passwordCode = password.charCodeAt(index);
    const keyCode = key.charCodeAt(index % key.length);
    const mixedCode = passwordCode ^ keyCode;

    encrypted += mixedCode.toString(16).padStart(2, "0");
  }

  return encrypted;
}

export function decryptPassword(encryptedPassword: string, userId: string) {
  const key = getSecretKey(userId);
  let decrypted = "";

  for (let index = 0; index < encryptedPassword.length; index += 2) {
    const encryptedChunk = encryptedPassword.slice(index, index + 2);
    const encryptedCode = parseInt(encryptedChunk, 16);
    const keyCode = key.charCodeAt((index / 2) % key.length);
    const originalCode = encryptedCode ^ keyCode;

    decrypted += String.fromCharCode(originalCode);
  }

  return decrypted;
}
