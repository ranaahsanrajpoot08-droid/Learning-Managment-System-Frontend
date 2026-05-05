import { useEffect, useState } from "react";
import { storage } from "../utils/storage";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => storage.get(key, initialValue));
  useEffect(() => { storage.set(key, value); }, [key, value]);
  return [value, setValue];
}