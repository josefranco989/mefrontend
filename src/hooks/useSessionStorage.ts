import { useState, useEffect } from "react";

export const useReadSessionStorage = (name: string): string => {
  const [value, setValue] = useState<string>("");

  useEffect(() => {
    setValue(sessionStorage.getItem(name) || "");
  }, [name]);

  return value;
};

export const useWriteSessionStorage = (name: string, value: string) => {
  useEffect(() => {
    sessionStorage.setItem(name, value);
  }, [name]);

  return;
};
