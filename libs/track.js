const TRACKING_API = "https://brandbnalo.com/api/tracking/create";

// Set your default supplier ID here
const DEFAULT_SUPPLIER_TOKEN = "6a9fb2bdd936bdc2bb1d6df7";

export const trackEvent = ({ eventType, obj = null, source = "Website", supplierToken, }) => {
  // Get current website URL
  const webisteUrl = typeof window !== "undefined" ? window.location.hostname + window.location.pathname : "";

  const payload = {
    productId: obj || "N/A",
    supplierToken: supplierToken || obj?.supplierToken || DEFAULT_SUPPLIER_TOKEN,
    eventType,
    source: webisteUrl || source,
  };

  if (!payload.supplierToken) {
    console.warn("Tracking: supplierToken missing");
    return;
  }

  fetch(TRACKING_API, {
    method: "POST",
    headers: { "Content-Type": "application/json", },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch((error) => {
    console.error("Tracking Error:", error);
  });
};


export const handleCallClick = ({ obj = null, source = "Website", supplierToken, }) => {
  trackEvent({
    eventType: "call_click",
    obj,
    source,
    supplierToken,
  });
};

export const handleWhatsappClick = ({ obj = null, source = "Website", supplierToken, }) => {
  trackEvent({
    eventType: "whatsapp_click",
    obj,
    source,
    supplierToken,
  });
};
