import { useState, useEffect } from "react";

export const useReadSessionStorage = (name: string): string => {
  const [value, setValue] = useState<string>("");

  useEffect(() => {
    setValue(sessionStorage.getItem(name) || "");
  }, [name]);

  return value;
};
