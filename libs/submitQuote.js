// Sends the quote form to our own /api/enquiry route.
export async function submitQuote({ company, message, ...fields }) {
  const res = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // the API has no company field, so it goes inside the message
    body: JSON.stringify({
      ...fields,
      message: [company && `Company: ${company}`, message].filter(Boolean).join("\n"),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(data.message || "Could not send your request. Please try again.");
  }
}
