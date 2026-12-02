function gameSavePrefix(userId: string) {
  return `daily-assistant:games:v1:${encodeURIComponent(userId)}:`;
}

export function gameSaveKey(userId: string, slug: string) {
  return gameSavePrefix(userId) + slug;
}

export function clearGameSaves(userId: string) {
  try {
    const prefix = gameSavePrefix(userId);
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix)) localStorage.removeItem(key);
    }
  } catch {
    // The browser can disable local storage. Account cleanup still proceeds.
  }
}
