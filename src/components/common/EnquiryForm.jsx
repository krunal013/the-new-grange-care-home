"use client";

import { useId, useState } from "react";
import TurnstileCaptcha from "./TurnstileCaptcha";
import { ENQUIRY_REASONS } from "@/lib/site";

// Today in the UK as YYYY-MM-DD, so a visit cannot be requested for a past date.
const todayInUk = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());

const EMPTY = { fullName: "", contact: "", message: "" };

// One short enquiry form shared by every page. It deliberately asks for no
// medical information: only who you are, how to reach you and why.
export default function EnquiryForm({
  formType,
  initialReason = "",
  inputClass,
  buttonClass,
  buttonLabel = "Send Enquiry",
  showLabels = false,
  requireConsent = false,
  // Extra questions for a dedicated form; these replace the "reason" question.
  fields,
  successAlert = true,
  onSuccess,
}) {
  const id = useId();
  const [form, setForm] = useState(EMPTY);
  const [method, setMethod] = useState("Phone");
  const [reason, setReason] = useState(initialReason);
  const [extra, setExtra] = useState({});
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");
  // Turnstile tokens work once, so remount the widget after each attempt.
  const [captchaKey, setCaptchaKey] = useState(0);

  const byPhone = method === "Phone";
  const labelClass = showLabels
    ? "block mb-1.5 text-sm font-medium text-gray-700"
    : "sr-only";

  const update = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType,
          fullName: form.fullName,
          preferredContact: method,
          phone: byPhone ? form.contact : "",
          email: byPhone ? "" : form.contact,
          reason: ENQUIRY_REASONS.find((r) => r.key === reason)?.label,
          message: form.message,
          ...extra,
          turnstileToken: token,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        alert(result.message || "Something went wrong. Please try again.");
        return;
      }

      if (successAlert) alert("Thank you! Your enquiry has been received.");
      setForm(EMPTY);
      setReason("");
      setExtra({});
      setConsent(false);
      onSuccess?.();
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      setToken("");
      setCaptchaKey((k) => k + 1);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor={`${id}-name`} className={labelClass}>
          Your name
        </label>
        <input
          id={`${id}-name`}
          type="text"
          name="fullName"
          autoComplete="name"
          required
          value={form.fullName}
          onChange={update}
          placeholder="Your name"
          className={inputClass}
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-gray-700">
          How would you like us to contact you?
        </legend>
        <div className="flex gap-2">
          {["Phone", "Email"].map((option) => (
            <label
              key={option}
              className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-purple-400 ${
                method === option
                  ? "border-purple-600 bg-purple-600 text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-purple-300"
              }`}
            >
              <input
                type="radio"
                name={`${id}-method`}
                value={option}
                checked={method === option}
                onChange={() => {
                  setMethod(option);
                  setForm((prev) => ({ ...prev, contact: "" }));
                }}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${id}-contact`} className={labelClass}>
          {byPhone ? "Phone number" : "Email address"}
        </label>
        <input
          key={method}
          id={`${id}-contact`}
          type={byPhone ? "tel" : "email"}
          name="contact"
          autoComplete={byPhone ? "tel" : "email"}
          required
          value={form.contact}
          onChange={update}
          placeholder={byPhone ? "Phone number" : "Email address"}
          className={inputClass}
        />
      </div>

      {fields?.map(({ name, label, required, options, type }) => {
        const props = {
          id: `${id}-${name}`,
          required,
          value: extra[name] ?? "",
          onChange: (e) =>
            setExtra((prev) => ({ ...prev, [name]: e.target.value })),
          className: inputClass,
        };
        return (
          <div key={name}>
            <label htmlFor={props.id} className={labelClass}>
              {label}
            </label>
            {options ? (
              <select {...props}>
                <option value="" disabled={required}>
                  Please choose
                </option>
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                {...props}
                type={type}
                min={type === "date" ? todayInUk() : undefined}
              />
            )}
          </div>
        );
      })}

      {!fields && (
        <div>
          <label htmlFor={`${id}-reason`} className={labelClass}>
            Reason for enquiry
          </label>
          <select
            id={`${id}-reason`}
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              Reason for enquiry
            </option>
            {ENQUIRY_REASONS.map((r) => (
              <option key={r.key} value={r.key}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`${id}-message`} className={labelClass}>
          Message (optional)
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={3}
          value={form.message}
          onChange={update}
          placeholder="Message (optional)"
          className={`${inputClass} resize-none`}
        />
        <p className="mt-1 text-xs text-gray-500">
          Please do not include confidential medical information.
        </p>
      </div>

      {requireConsent && (
        <label className="flex items-start gap-3 text-xs text-gray-500">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 accent-purple-500"
          />
          I agree that my personal data will be processed in accordance with the
          privacy policy.
        </label>
      )}

      <TurnstileCaptcha key={captchaKey} onVerify={setToken} />

      <button type="submit" disabled={loading} className={buttonClass}>
        {loading ? "Sending..." : buttonLabel}
      </button>
    </form>
  );
}
