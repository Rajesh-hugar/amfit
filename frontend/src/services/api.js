// Tries to post to backend if VITE_API_URL or REACT_APP_API_URL is set.
const API_BASE =
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_URL) ||
  (typeof process !== "undefined" && process.env && process.env.REACT_APP_API_URL) ||
  "";

export async function postBmi(body) {
  if (!API_BASE) {
    return Promise.reject(new Error("API not configured"));
  }
  const res = await fetch(`${API_BASE.replace(/\/$/, "")}/api/v1/bmi`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("API error");
  return res.json();
}
