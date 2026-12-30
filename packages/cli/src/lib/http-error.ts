import { readJsonSafely } from "./safe-json";

interface ErrorResponse {
  status: number;
  statusText: string;
  headers: { get: (name: string) => string | null };
  text: () => Promise<string>;
}

export const getErrorMessage = async (response: ErrorResponse) => {
  try {
    const data = (await readJsonSafely(response)) as { error?: string };

    if (typeof data?.error === "string" && data.error.length > 0) {
      return data.error;
    }
  } catch {
  }

  return response.statusText || `Request failed with status ${response.status}`;
};