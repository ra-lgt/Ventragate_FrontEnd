import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { GeneralApiResponse } from "../type/common";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const safeFetch = async (url: string, options?: RequestInit): Promise<GeneralApiResponse> => {
  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message: data?.message || `HTTP error ${response.status}`,
        data: [],
      };
    }

    return data;
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Network error",
      data: [],
    };
  }
};
