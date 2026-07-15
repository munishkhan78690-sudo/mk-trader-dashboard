"use client";

// The prototypes were originally built as Claude.ai artifacts, where
// `window.storage` is a special key-value API injected by that sandbox.
// Outside of Claude.ai it doesn't exist, so we back it with real
// localStorage here — same method signatures, so none of the ported
// page scripts need to change.
export function installStoragePolyfill() {
  if (typeof window === "undefined") return;
  if (window.storage) return; // already installed, or a real one exists

  const PREFIX = "mktp:";

  window.storage = {
    async get(key) {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw === null) throw new Error("Key not found: " + key);
      return { key, value: raw, shared: false };
    },
    async set(key, value) {
      localStorage.setItem(PREFIX + key, value);
      return { key, value, shared: false };
    },
    async delete(key) {
      localStorage.removeItem(PREFIX + key);
      return { key, deleted: true, shared: false };
    },
    async list(prefix) {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(PREFIX)) {
          const bare = k.slice(PREFIX.length);
          if (!prefix || bare.startsWith(prefix)) keys.push(bare);
        }
      }
      return { keys, prefix, shared: false };
    },
  };
}
