"use client";

import { useState, FormEvent } from "react";

// To connect to Formspree:
// 1. Sign up at formspree.io and create a separate form for contact messages
// 2. Replace the FORMSPREE_ENDPOINT below with that form's endpoint

const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_CONTACT_FORM_ID";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const initialData: FormData = { name: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState("submitting");
    setErrorMessage("");

    try {
      // Uncomment to enable Formspree:
      // const res = await fetch(FORMSPREE_ENDPOINT, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json", Accept: "application/json" },
      //   body: JSON.stringify(formData),
      // });
      // if (!res.ok) throw new Error("Submission failed");

      await new Promise((resolve) => setTimeout(resolve, 1000));
      void FORMSPREE_ENDPOINT;

      setState("success");
      setFormData(initialData);
    } catch {
      setState("error");
      setErrorMessage("Something went wrong. Please call us directly.");
    }
  };

  if (state === "success") {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-montserrat)" }}>
          Message Sent!
        </h3>
        <p className="text-gray-600 text-sm mb-5">
          We received your message and will get back to you within 24 hours.
        </p>
        <button onClick={() => setState("idle")} className="btn-secondary text-sm">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h2
        className="text-xl font-bold text-gray-900 mb-6"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        Send Us a Message
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-name" className="label">Full Name *</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Smith"
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className="label">Phone</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 000-0000"
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="label">Email Address *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="label">Message *</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="How can we help you? Tell us about your lawn care needs..."
            className="input-field resize-none"
          />
        </div>

        {state === "error" && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={state === "submitting"}
          className="btn-primary w-full py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {state === "submitting" ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </button>
      </form>
    </div>
  );
}
