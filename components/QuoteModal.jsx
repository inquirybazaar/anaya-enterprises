"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, X } from "lucide-react";
import { submitQuote } from "@/libs/submitQuote";

const NAVY = "#14406B";
const NAVY_DARK = "#0D2941";
const YELLOW = "#FFC72C";

const empty = {
  name: "",
  company: "",
  phone: "",
  email: "",
  product: "",
  location: "",
  message: "",
};

const MESSAGE_MAX = 500;

// letters in any language, spaces, and . ' -
const NAME_RE = /^\p{L}[\p{L}\p{M} .'’-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;
// digits with optional leading +, spaces, hyphens, brackets
const PHONE_RE = /^\+?[\d\s()-]+$/;

// each rule gets the trimmed value and returns an error message, or "" if valid
const rules = {
  name: (v) => {
    if (!v) return "Full name is required.";
    if (v.length < 2) return "Name must be at least 2 characters.";
    if (!NAME_RE.test(v)) return "Use letters, spaces, . ' or - only.";
    return "";
  },
  company: () => "",
  phone: (v) => {
    if (!v) return "Phone number is required.";
    const digits = v.replace(/\D/g, "").length;
    if (!PHONE_RE.test(v) || digits < 10 || digits > 15)
      return "Enter a valid phone number (10–15 digits).";
    return "";
  },
  email: (v) => {
    if (!v) return "Email is required.";
    if (!EMAIL_RE.test(v)) return "Enter a valid email address.";
    return "";
  },
  product: (v) => {
    if (!v) return "Product is required.";
    if (v.length < 2) return "Enter at least 2 characters.";
    return "";
  },
  location: (v) => {
    if (!v) return "Delivery city is required.";
    if (v.length < 2 || !NAME_RE.test(v)) return "Enter a valid city name.";
    return "";
  },
  message: (v) =>
    v.length > MESSAGE_MAX ? `Keep it under ${MESSAGE_MAX} characters.` : "",
};

// keep digits, spaces, hyphens, brackets, and a + only at the start
const cleanPhone = (v) =>
  v.replace(/[^\d\s()+-]/g, "").replace(/(?!^)\+/g, "");

const validate = (key, value) => rules[key](value.trim());

const fieldClass =
  "w-full rounded-md border border-grey/15 px-3 py-2 text-sm text-grey-500 placeholder-slate-500 outline-none transition focus:border-[#FFC72C] focus:ring-2 focus:ring-[#FFC72C]/30";
const labelClass =
  "mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-black-300";

function Field({ label, required, error, errorId, children }) {
  return (
    <div>
      <label className="block">
        <span className={labelClass}>
          {label}
          {required && <span className="text-[#FFC72C]"> *</span>}
        </span>
        {children}
      </label>
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function QuoteModal({
  open,
  onClose,
  product = "",
  image = "/about-materials_.webp",
}) {
  const [form, setForm] = useState(empty);
  const [whatsappUrl, setWhatsappUrl] = useState(""); // set once the enquiry is sent
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({}); // per-field messages
  const firstRef = useRef(null);

  useEffect(() => {
    if (open) {
      setForm({ ...empty, product });
      setWhatsappUrl("");
      setError("");
      setErrors({});
      const t = setTimeout(() => firstRef.current?.focus(), 150);
      return () => clearTimeout(t);
    }
  }, [open, product]);

  // after success: open WhatsApp, then close the modal.
  // If the browser blocks the new tab, stay open so the link can be tapped.
  useEffect(() => {
    if (!open || !whatsappUrl) return;
    let closeTimer;
    const openTimer = setTimeout(() => {
      if (window.open(whatsappUrl, "_blank")) closeTimer = setTimeout(onClose, 2000);
    }, 1000);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
    };
  }, [open, whatsappUrl, onClose]);

  // esc to close + lock body scroll
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const set = (k) => (e) => {
    let { value } = e.target;
    // phone: drop letters and symbols as they are typed or pasted
    if (k === "phone") value = cleanPhone(value);
    setForm((f) => ({ ...f, [k]: value }));
    // once a field shows an error, re-check it as the user types
    if (errors[k]) setErrors((errs) => ({ ...errs, [k]: validate(k, value) }));
  };

  const blur = (k) => (e) => {
    const { value } = e.target;
    setErrors((errs) => ({ ...errs, [k]: validate(k, value) }));
  };

  // shared props for every input and the textarea
  const fieldProps = (k) => ({
    name: k,
    value: form[k],
    onChange: set(k),
    onBlur: blur(k),
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `quote-${k}-error` : undefined,
    className: `${fieldClass} ${errors[k] ? "!border-red-500" : ""}`,
  });

  const errorProps = (k) => ({
    error: errors[k],
    errorId: `quote-${k}-error`,
  });

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const formEl = e.currentTarget;
    const values = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, v.trim()])
    );
    const found = Object.fromEntries(
      Object.keys(rules).map((k) => [k, validate(k, values[k])])
    );
    setErrors(found);
    const firstInvalid = Object.keys(rules).find((k) => found[k]);
    if (firstInvalid) {
      formEl.elements[firstInvalid].focus();
      return;
    }

    setSending(true);
    setError("");
    try {
      setWhatsappUrl(await submitQuote({ ...values, place: values.location }));
    } catch (err) {
      console.log(err);
      setError("Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative max-h-[92vh] w-full max-w-xl overflow-hidden lg:grid lg:max-w-4xl lg:grid-cols-[2fr_3fr] rounded-xl border border-white/10 bg-[#071a2b] shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
          >
            {/* yellow top accent */}
            <div
              className="h-1 w-full lg:col-span-2"
              style={{ background: YELLOW }}
            />

            {/* image panel: desktop only */}
            <div
              className="relative hidden lg:block"
              style={{
                background: `linear-gradient(160deg, ${NAVY} 0%, ${NAVY_DARK} 55%, #071a2b 100%)`,
              }}
            >
              <img
                src={image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* right side: header + form */}
            <div className="min-w-0">
              {/* header */}
              <div
                className="relative px-5 py-3.5 sm:px-6"
                style={{
                  background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_DARK} 55%, #071a2b 100%)`,
                }}
              >
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute right-3 top-3 rounded-full bg-black/40 p-1.5 text-white transition hover:bg-[#FFC72C] hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
                <h2
                  id="quote-title"
                  className="text-xl font-extrabold text-white sm:text-2xl"
                >
                  Request a <span style={{ color: YELLOW }}>Quote</span>
                </h2>
                <p className="mt-0.5 text-xs text-slate-200">
                  Tell us what you need and we'll get back with pricing.
                </p>
              </div>

              {/* body */}
              <div className="max-h-[calc(92vh-90px)] overflow-y-auto px-5 py-4 sm:px-6 bg-white">
                {whatsappUrl ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-6 text-center"
                  >
                    <CheckCircle2
                      className="mx-auto h-12 w-12"
                      style={{ color: YELLOW }}
                    />
                    <h3 className="mt-4 text-xl font-bold text-[#0F1B2B]">
                      Thank you, {form.name.split(" ")[0] || "we've got it"}!
                    </h3>
                    <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
                      Your request has been received. We will contact you
                      shortly with a quotation.
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 block text-sm font-semibold text-green-700 underline"
                    >
                      Continue on WhatsApp
                    </a>
                    <button
                      onClick={onClose}
                      className="mt-6 rounded-lg px-6 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
                      style={{ background: YELLOW }}
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={submit} noValidate className="grid gap-3 sm:grid-cols-2">
                    <Field label="Full name" required {...errorProps("name")}>
                      <input
                        ref={firstRef}
                        required
                        maxLength={60}
                        placeholder="Your name"
                        autoComplete="name"
                        {...fieldProps("name")}
                      />
                    </Field>
                    <Field label="Company" {...errorProps("company")}>
                      <input
                        maxLength={100}
                        placeholder="Company name"
                        autoComplete="organization"
                        {...fieldProps("company")}
                      />
                    </Field>
                    <Field label="Phone" required {...errorProps("phone")}>
                      <input
                        required
                        type="tel"
                        maxLength={20}
                        inputMode="tel"
                        placeholder="Enter Mobile Number"
                        autoComplete="tel"
                        {...fieldProps("phone")}
                      />
                    </Field>
                    <Field label="Email" required {...errorProps("email")}>
                      <input
                        required
                        type="email"
                        maxLength={100}
                        placeholder="Enter Email"
                        autoComplete="email"
                        {...fieldProps("email")}
                      />
                    </Field>

                    <Field label="Product needed" required {...errorProps("product")}>
                      <input
                        required
                        maxLength={100}
                        placeholder="e.g. Titanium Dioxide R2195"
                        {...fieldProps("product")}
                      />
                    </Field>
                    <Field label="Delivery city" required {...errorProps("location")}>
                      <input
                        required
                        maxLength={60}
                        placeholder="City"
                        {...fieldProps("location")}
                      />
                    </Field>

                    <div className="sm:col-span-2">
                      <Field label="Project details" {...errorProps("message")}>
                        <textarea
                          rows={2}
                          maxLength={MESSAGE_MAX}
                          placeholder="Grade, quantity, anything else we should know…"
                          {...fieldProps("message")}
                          className={`${fieldProps("message").className} resize-none`}
                        />
                      </Field>
                      <p className="mt-1 text-right text-[10px] text-slate-500">
                        {form.message.length}/{MESSAGE_MAX}
                      </p>
                    </div>

                    {error && (
                      <p
                        className="text-sm text-red-400 sm:col-span-2"
                        role="alert"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex items-center justify-end gap-2.5 sm:col-span-2">
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex items-center justify-center gap-2 rounded-md px-6 py-2 text-sm font-bold text-black shadow-[0_6px_18px_rgba(255,199,44,0.25)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
                        style={{ background: YELLOW }}
                      >
                        {sending ? "Sending…" : "Submit Request"}
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}