"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { serviceInterests } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { buildInquiryEmail, type InquiryPayload } from "@/lib/contact-form";
import { phoneHref } from "@/lib/phone";
import styles from "./site.module.css";

type Errors = Partial<Record<keyof InquiryPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: InquiryPayload): Errors {
  const errors: Errors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your work email.";
  else if (!EMAIL_RE.test(values.email)) errors.email = "Check your email address, for example name@company.com.";
  if (!values.message.trim()) errors.message = "Please describe your requirements.";
  return errors;
}

const empty: InquiryPayload = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function QuoteForm() {
  const uid = useId();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const field = (name: keyof InquiryPayload) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  const label = (name: keyof InquiryPayload, text: string) => (
    <label htmlFor={`${uid}-${name}`}>{text}</label>
  );
  const error = (name: keyof InquiryPayload) =>
    errors[name] ? (
      <p id={`${uid}-${name}-error`} className={styles.formError}>
        {errors[name]}
      </p>
    ) : null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    window.location.href = buildInquiryEmail(values);
    setOpened(true);
  }

  return (
    <form id="quote" onSubmit={handleSubmit} noValidate className={styles.form}>
      <div>
        {label("fullName", "Full Name")}
        <input {...field("fullName")} type="text" autoComplete="name" required />
        {error("fullName")}
      </div>
      <div>
        {label("company", "Company Name (optional)")}
        <input {...field("company")} type="text" autoComplete="organization" />
      </div>
      <div>
        {label("email", "Work Email")}
        <input {...field("email")} type="email" autoComplete="email" required />
        {error("email")}
      </div>
      <div>
        {label("phone", "Phone (optional)")}
        <input {...field("phone")} type="tel" autoComplete="tel" />
      </div>
      <div className={styles.formWide}>
        {label("service", "Service Interest (optional)")}
        <select {...field("service")}>
          <option value="">Select a Service</option>
          {serviceInterests.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.formWide}>
        {label("message", "Message / Project Brief")}
        <textarea {...field("message")} rows={5} required />
        {error("message")}
      </div>
      <div className={styles.formWide}>
        <button type="submit" className={`${styles.btn} ${styles.btnBlue}`}>
          Write the email <ArrowRight size={18} aria-hidden />
        </button>
        <p className={styles.formNote} role="status">
          {opened ? (
            <>
              Your email app should now be open with the message filled in. Press send there and it
              reaches us. If nothing opened, write to{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call{" "}
              <a href={phoneHref}>{siteConfig.phone}</a>.
            </>
          ) : (
            "This opens your email app with everything filled in, ready to send."
          )}
        </p>
      </div>
    </form>
  );
}
