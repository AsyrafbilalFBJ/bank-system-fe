import { errorDuplicateValue } from "./utils/formatter";

export const API_BASE_URL = import.meta.env.VITE_SERVER_URL;

async function handleResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    let message =
      data?.message || `Request failed with status ${response.status}`;

    const duplicateRegex = /Duplicate entry '(.+?)' for key '(.+?)'/;
    const match = message.match(duplicateRegex);

    if (match) {
      let keyName = match[2];

      message = `Data '${errorDuplicateValue(keyName)}' is already exists.`;
    }

    throw new Error(message);
  }

  return data;
}

export async function apiGet(path) {
  const res = await fetch(`${API_BASE_URL}${path}`);
  return handleResponse(res);
}

export async function apiPost(path, body = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handleResponse(res);
}

export async function apiPut(path, body = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return handleResponse(res);
}

export async function apiDelete(path) {
  const res = await fetch(`${API_BASE_URL}${path}`, { method: "DELETE" });
  return handleResponse(res);
}
