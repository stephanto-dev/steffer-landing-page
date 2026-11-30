import { INDEXNOW_KEY } from "./constants";

const INDEXNOW_HOST = "www.steffer.com.br";
const INDEXNOW_API = "https://api.indexnow.org/indexnow";

export async function submitToIndexNow(
  urls: string[],
): Promise<{ status: number; ok: boolean; error?: string }> {
  if (!urls.length) {
    return { status: 0, ok: false, error: "No URLs provided" };
  }

  const keyLocation = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;

  try {
    const response = await fetch(INDEXNOW_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host: INDEXNOW_HOST,
        key: INDEXNOW_KEY,
        keyLocation,
        urlList: urls,
      }),
    });

    return {
      status: response.status,
      ok: response.ok,
      error: response.ok ? undefined : await response.text(),
    };
  } catch (error) {
    return {
      status: 0,
      ok: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
