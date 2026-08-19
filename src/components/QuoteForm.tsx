"use client";

import { useState, FormEvent } from "react";

// To connect to Formspree:
// 1. Sign up at formspree.io and create a form
// 2. Replace the FORMSPREE_ENDPOINT below with your form's endpoint
// 3. Remove the simulateSubmit block in handleSubmit

const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  propertySize: string;
  preferredDate: string;
  details: string;
}

const initialData: FormData = {
  name: "",
  phone: "",
  email: "",
  address: "",
  service: "",
  propertySize: "",
  preferredDate: "",
  details: "",
};

export default function QuoteForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState("submitting");
    setErrorMessage("");

    try {
      // ----- Formspree integration -----
      // Uncomment the lines below once you've added your Formspree endpoint above.
      // const res = await fetch(FORMSPREE_ENDPOINT, {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json", Accept: "application/json" },
      //   body: JSON.stringify(formData),
      // });
      // if (!res.ok) throw new Error("Submission failed");

      // Placeholder: simulates a successful submission in dev
      await new Promise((resolve) => setTimeout(resolve, 1200));
      void FORMSPREE_ENDPOINT; // suppress unused variable warning until wired up

      setState("success");
      setFormData(initialData);
    } catch {
      setState("error");
      setErrorMessage("Something went wrong. Please try again or call us directly.");
    }
  };

  if (state === "success") {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-montserrat)" }}>
          Quote Request Sent!
        </h3>
        <p className="text-gray-600 mb-6">
          Thanks for reaching out! We&apos;ll review your request and get back to you within 24 hours.
        </p>
        <button
          onClick={() => setState("idle")}
          className="btn-secondary text-sm"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h2
        className="text-2xl font-bold text-gray-900 mb-2"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        Request Your Free Estimate
      </h2>
      <p className="text-gray-500 text-sm mb-8">
        Fill in the details below and we&apos;ll prepare a personalized quote for you.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Name & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="label">Full Name *</label>
            <input
              id="name"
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
            <label htmlFor="phone" className="label">Phone Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 000-0000"
              className="input-field"
            />
          </div>
        </div>

        {/* Row 2: Email & Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="email" className="label">Email Address *</label>
            <input
              id="email"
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
            <label htmlFor="address" className="label">Property Address *</label>
            <input
              id="address"
              name="address"
              type="text"
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="123 Main St, City, PA"
              className="input-field"
            />
          </div>
        </div>

        {/* Row 3: Service & Property Size */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="service" className="label">Service Needed *</label>
            <select
              id="service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className="input-field bg-white"
            >
              <option value="" disabled>Select a service</option>
              <option value="Lawn Mowing">Lawn Mowing</option>
              <option value="Mulching">Mulching</option>
              <option value="Landscaping">Landscaping</option>
              <option value="Fall Cleanup">Fall Cleanup</option>
              <option value="Multiple Services">Multiple Services</option>
              <option value="Other">Other / Not Sure</option>
            </select>
          </div>
          <div>
            <label htmlFor="propertySize" className="label">Property Size</label>
            <select
              id="propertySize"
              name="propertySize"
              value={formData.propertySize}
              onChange={handleChange}
              className="input-field bg-white"
            >
              <option value="" disabled>Approximate size</option>
              <option value="Under 1/4 acre">Under 1/4 acre</option>
              <option value="1/4 to 1/2 acre">1/4 to 1/2 acre</option>
              <option value="1/2 to 1 acre">1/2 to 1 acre</option>
              <option value="1 to 2 acres">1 to 2 acres</option>
              <option value="Over 2 acres">Over 2 acres</option>
              <option value="Not sure">Not sure</option>
            </select>
          </div>
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor="preferredDate" className="label">Preferred Start Date</label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            value={formData.preferredDate}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            className="input-field"
          />
        </div>

        {/* Additional Details */}
        <div>
          <label htmlFor="details" className="label">Additional Details</label>
          <textarea
            id="details"
            name="details"
            rows={4}
            value={formData.details}
            onChange={handleChange}
            placeholder="Describe your project, any special requirements, or questions you have..."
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
          className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {state === "submitting" ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending Request...
            </>
          ) : (
            "Submit Quote Request"
          )}
        </button>

        <p className="text-center text-xs text-gray-400">
          By submitting, you agree to be contacted by Z&amp;D Landscaping about your quote request.
        </p>
      </form>
    </div>
  );
}
