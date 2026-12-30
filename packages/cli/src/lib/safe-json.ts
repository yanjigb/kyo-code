interface JsonReadable {
  status: number;
  headers: { get: (name: string) => string | null };
  text: () => Promise<string>;
}

export const readJsonSafely = async (response: JsonReadable): Promise<unknown> => {
  const contentType = response.headers.get("content-type") ?? "";
  const text = await response.text();

  if (!contentType.toLowerCase().includes("application/json")) {
    const snippet = text.trim().slice(0, 200);
    throw new Error(
      `Expected JSON response but got ${contentType || "unknown content-type"} (status ${response.status}): ${snippet}`
    );
  }

  try {
    return JSON.parse(text);
  } catch {
    const snippet = text.trim().slice(0, 200);
    throw new Error(
      `Failed to parse JSON response (status ${response.status}): ${snippet}`
    );
  }
};