export const processText = async (text, mode) => {
  const response = await fetch("http://127.0.0.1:8000/process-text", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, mode }),
  });
  if (!response.ok) throw new Error("Failed to process text");
  return await response.json();
};
