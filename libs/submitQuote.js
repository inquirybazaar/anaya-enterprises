const API_URL = "https://brandbnalo.com/api/form/add";
const SUPPLIER_TOKEN = "6a19599b79a7cd6dff26a4c5";
const WHATSAPP_NUMBER = "918587901795";

export async function submitQuote({ name, phone, email, product, message, company, place }) {
  const fullMessage = [company && `Company: ${company}`, message].filter(Boolean).join("\n");

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      platform: window.location.hostname + window.location.pathname,
      platformEmail: "sales@aanyaenterprise.com",
      supplierToken: SUPPLIER_TOKEN,
      name,
      phone,
      email,
      place: place || "N/A",
      product,
      message: fullMessage,
    }),
  });

  const data = await res.json();
  if (!data?.success) throw new Error("Enquiry was not accepted");

  const text = `Hi, I am ${name}.

Email: ${email}
Product: ${product}

Message: ${fullMessage}

Contact: ${phone}`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
