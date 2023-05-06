// Shortens the checksummed version of the input address to have 0x + 4 characters at start and end
export function formatAddress(
  address: string | null | undefined,
  ensName: string | null | undefined,
  chars = 4,
): string {
  if (ensName) return ensName;
  else if (address)
    return `${address.substring(0, chars + 2).toLowerCase()}...${address.substring(42 - chars)}`;
  else return "";
}

export function setLocalStorageItem<T>(key: string, value: T) {
  typeof window !== "undefined" && localStorage.setItem(key, JSON.stringify(value));
}

export function getLocalStorageItem<T>(key: string): T | undefined {
  const valueString = typeof window !== "undefined" ? localStorage.getItem(key) : "";
  return valueString ? JSON.parse(valueString) : undefined;
}

export function setSessionStorageItem<T>(key: string, value: T) {
  typeof window !== "undefined" && sessionStorage.setItem(key, JSON.stringify(value));
}

export function getSessionStorageItem<T>(key: string): T | undefined {
  const valueString = typeof window !== "undefined" ? sessionStorage.getItem(key) : "";
  return valueString ? JSON.parse(valueString) : undefined;
}

export function removeLocalStorageItem(key: string) {
  if (typeof window !== "undefined") localStorage.removeItem(key);
}

export function clearLocalStorage() {
  if (typeof window !== "undefined") localStorage.clear();
}
