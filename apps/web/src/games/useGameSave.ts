import { ref, watch, type Ref } from "vue";

import { useAuthStore } from "../stores/auth";
import { gameSaveKey } from "./saveStorage";

export function useGameSave<T>(
  slug: string,
  create: () => T,
  isValid: (value: unknown) => value is T,
) {
  const auth = useAuthStore();
  const owner = auth.userId;
  const key = owner ? gameSaveKey(owner, slug) : null;
  const saveUnavailable = ref(!key);

  function restore() {
    if (key) {
      try {
        const saved = localStorage.getItem(key);
        if (saved !== null) {
          const value: unknown = JSON.parse(saved);
          if (isValid(value)) return value;
        }
      } catch {
        // A damaged or unavailable save can always be replaced by a new game.
      }
    }
    return create();
  }

  const state = ref(restore()) as Ref<T>;
  watch(
    state,
    (value) => {
      if (!key || auth.userId !== owner) return;
      try {
        localStorage.setItem(key, JSON.stringify(value));
        saveUnavailable.value = false;
      } catch {
        saveUnavailable.value = true;
      }
    },
    { deep: true, immediate: true },
  );
  return { state, saveUnavailable };
}
