import LZString from "lz-string";
import { ProfileData, DEFAULT_PROFILE } from "./types";

const STORAGE_KEY = "my_profile_data_v1.1";
const LIBRARY_KEY = "my_profile_library_v1.1";

export function saveProfile(data: ProfileData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadProfile(): ProfileData {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return DEFAULT_PROFILE;
  try {
    const data = JSON.parse(saved);
    if (!data.id) data.id = "default";
    return data;
  } catch (e) {
    return DEFAULT_PROFILE;
  }
}

export function saveToLibrary(data: ProfileData) {
  if (typeof window === "undefined") return;
  const library = getLibrary();
  const existingIndex = library.findIndex((p) => p.id === data.id);
  
  const updatedData = { ...data, updatedAt: Date.now() };
  
  if (existingIndex >= 0) {
    library[existingIndex] = updatedData;
  } else {
    library.push(updatedData);
  }
  
  localStorage.setItem(LIBRARY_KEY, JSON.stringify(library));
  saveProfile(updatedData); // Also set as active
}

export function deleteFromLibrary(id: string) {
  if (typeof window === "undefined") return;
  const library = getLibrary().filter((p) => p.id !== id);
  localStorage.setItem(LIBRARY_KEY, JSON.stringify(library));
}

export function getLibrary(): ProfileData[] {
  if (typeof window === "undefined") return [];
  const saved = localStorage.getItem(LIBRARY_KEY);
  if (!saved) return [];
  try {
    return JSON.parse(saved);
  } catch (e) {
    return [];
  }
}

export function compressData(data: ProfileData): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(data));
}

export function decompressData(compressed: string): ProfileData | null {
  try {
    const json = LZString.decompressFromEncodedURIComponent(compressed);
    if (!json) return null;
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}

export function generateShareUrl(data: ProfileData): string {
  if (typeof window === "undefined") return "";
  const compressed = compressData(data);
  const url = new URL(window.location.origin);
  url.searchParams.set("p", compressed);
  return url.toString();
}
