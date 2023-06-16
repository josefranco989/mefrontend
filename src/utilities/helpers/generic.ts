import {
  MILLISECONDS_DAY,
  MILLISECONDS_HOUR,
  MILLISECONDS_MINUTE,
  MILLISECONDS_MONTH,
  MILLISECONDS_YEAR,
} from "utilities/constants";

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

export const formatLargeNumber = (num: number | string): string => {
  num = Number(num);
  if (num >= 10 ** 12) {
    return `${formatNumber(num / 10 ** 12)}t`;
  }
  if (num >= 10 ** 9) {
    return `${formatNumber(num / 10 ** 9)}b`;
  }
  if (num >= 10 ** 6) {
    return `${formatNumber(num / 10 ** 6)}m`;
  }
  if (num >= 10 ** 5) {
    return `${formatNumber(num / 10 ** 3)}k`;
  }
  return formatNumber(num);
};

// Add commas to large numbers and limit to two decimal places if nonzero
export const formatNumber = (num: number | string, decimals?: number): string => {
  if (typeof num === "string") num = num.replace(/,/g, "");
  if (!Number(num)) return "0"; // Don't append decimals to 0
  // If number contains 5 decimals than format with appropriate suffix
  if (+num >= 10 ** 5) return formatLargeNumber(Math.abs(+num));
  return (Math.floor(Math.abs(Number(num)) * 1_00) / 1_00).toLocaleString(undefined, {
    minimumFractionDigits: decimals ?? 2,
    maximumFractionDigits: decimals ?? 2,
  });
};

/**
 * Generates random string of provided length
 * @param length length in string, defaults to 6
 * @returns random string
 */
export const generateRandomString = (length = 6): string => {
  let result = "";
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
};

export const getShortenedAddress = (address: string, len = 6): string => {
  const shortenedAddress =
    address.substring(0, len + 2) + "..." + address.substring(address.length - len - 1);
  return shortenedAddress;
};

export const calculatePercentageChange = (
  last: number | string,
  first: number | string,
): number => {
  // Convert to number and default to zero if undefined
  first = +first || 0;
  last = +last || 0;
  if (!first && !last) {
    return 0;
  }
  if (!first) {
    first = last > 1 ? 1 : 0.01;
  }
  return ((last - first) / first) * 100;
};

export const calculateElapsedTime = (timestamp: number): string => {
  const formatTime = (
    elapsed: number,
    millis: number,
  ): { formattedTime: number; singular: string } => {
    const formattedTime = Math.round(elapsed / millis);
    const singular = formattedTime === 1 ? "" : "s";
    return { formattedTime, singular };
  };

  const elapsed = Date.now() - timestamp * 1000;
  if (elapsed < MILLISECONDS_MINUTE) {
    const { formattedTime, singular } = formatTime(elapsed, 1000);
    return `${formattedTime} second${singular} ago`;
  } else if (elapsed < MILLISECONDS_HOUR) {
    const { formattedTime, singular } = formatTime(elapsed, MILLISECONDS_MINUTE);
    return `${formattedTime} minute${singular} ago`;
  } else if (elapsed < MILLISECONDS_DAY) {
    const { formattedTime, singular } = formatTime(elapsed, MILLISECONDS_HOUR);
    return `${formattedTime} hour${singular} ago`;
  } else if (elapsed < MILLISECONDS_MONTH) {
    const { formattedTime, singular } = formatTime(elapsed, MILLISECONDS_DAY);
    return `${formattedTime} day${singular} ago`;
  } else if (elapsed < MILLISECONDS_YEAR) {
    const { formattedTime, singular } = formatTime(elapsed, MILLISECONDS_MONTH);
    return `${formattedTime} month${singular} ago`;
  } else {
    const { formattedTime, singular } = formatTime(elapsed, MILLISECONDS_YEAR);
    return `${formattedTime} year${singular} ago`;
  }
};

// eslint-disable-next-line
export const arrayEquals = (arr1: any[], arr2: any[]): boolean => {
  return JSON.stringify(arr1) === JSON.stringify(arr2);
};

export const formatSupplyTick = (val: number): string => {
  return val.toFixed(0);
};
